/**
 * data — 模拟 Server Components 渲染效果的数据层。
 *
 * 空间里没有服务器端 React 运行时，前后端只能走接口；这一层把
 * 接口数据缓存成一份共享状态：同 key 多组件共用一次请求，数据
 * 更新只通知订阅了这个 key 的组件，其余组件不重渲染。配合
 * 状态就近放、组件 memo，效果接近 RSC 的局部更新。
 *
 * 用法：
 *   const { data, error, isLoading, refetch } =
 *     useResource("tasks", () => actions.listTasks(), { staleTime: 30_000 });
 *   await mutateResource("tasks", optimisticList, () => actions.save(...));
 */
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

/** 一份缓存数据的状态。 */
export interface ResourceState<T> {
  /** 最近一次成功拿到的数据；没拿到过为 undefined。 */
  data: T | undefined;
  /** 最近一次请求的错误；成功后清空。 */
  error: unknown;
  /** 首次加载中（还没有任何数据）。 */
  isLoading: boolean;
  /** 后台刷新中（已有数据，正在拿新的）。 */
  isRefetching: boolean;
  /** 数据最后更新时间戳；0 表示从未成功。 */
  updatedAt: number;
}

interface Entry<T> {
  state: ResourceState<T>;
  listeners: Set<() => void>;
  promise: Promise<T> | null;
  fetcher: (() => Promise<T>) | null;
}

const cache = new Map<string, Entry<unknown>>();

function entry<T>(key: string): Entry<T> {
  let e = cache.get(key) as Entry<T> | undefined;
  if (!e) {
    e = {
      state: { data: undefined, error: undefined, isLoading: true, isRefetching: false, updatedAt: 0 },
      listeners: new Set(),
      promise: null,
      fetcher: null,
    };
    cache.set(key, e as Entry<unknown>);
  }
  return e;
}

function setState<T>(e: Entry<T>, patch: Partial<ResourceState<T>>): void {
  e.state = { ...e.state, ...patch };
  e.listeners.forEach((fn) => fn());
}

/** 发起或复用一次请求：同 key 并发只打一次接口。 */
function fetchEntry<T>(key: string, force = false): Promise<T> {
  const e = entry<T>(key);
  if (e.promise && !force) return e.promise;
  if (!e.fetcher) return Promise.reject(new Error(`useResource: no fetcher for ${key}`));
  setState(e, {
    isLoading: e.state.data === undefined,
    isRefetching: e.state.data !== undefined,
  });
  const p = e
    .fetcher()
    .then((data) => {
      if (e.promise === p) e.promise = null;
      setState(e, { data, error: undefined, isLoading: false, isRefetching: false, updatedAt: Date.now() });
      return data;
    })
    .catch((error: unknown) => {
      if (e.promise === p) e.promise = null;
      setState(e, { error, isLoading: false, isRefetching: false });
      throw error;
    });
  e.promise = p;
  return p;
}

/** useResource 选项。 */
export interface UseResourceOptions {
  /** 数据多久内算新鲜，不重复请求；默认 0，每次挂载都后台刷新。 */
  staleTime?: number;
  /** 定时后台刷新间隔 ms；不传不轮询。只刷新这一份数据。 */
  refetchInterval?: number;
  /** 窗口重新可见时刷新；默认 true。 */
  refetchOnVisible?: boolean;
}

/**
 * 订阅一份缓存数据。组件只在这份数据变化时重渲染；
 * 首次挂载触发请求，之后按 staleTime 决定是否后台刷新，
 * 刷新期间旧数据继续显示，不闪白。
 */
export function useResource<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: UseResourceOptions = {},
): ResourceState<T> & { refetch: () => Promise<T> } {
  const { staleTime = 0, refetchInterval, refetchOnVisible = true } = options;
  const e = entry<T>(key);
  e.fetcher = fetcher;
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const subscribe = useCallback(
    (onChange: () => void) => {
      const en = entry<T>(key);
      en.listeners.add(onChange);
      return () => {
        en.listeners.delete(onChange);
      };
    },
    [key],
  );
  const getSnapshot = useCallback(() => entry<T>(key).state, [key]);
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    const en = entry<T>(key);
    en.fetcher = () => fetcherRef.current();
    const stale = Date.now() - en.state.updatedAt > staleTime;
    if (en.state.data === undefined || stale) {
      void fetchEntry<T>(key).catch(() => undefined);
    }
    let timer: number | undefined;
    if (refetchInterval) {
      timer = window.setInterval(() => {
        if (document.visibilityState === "visible") {
          void fetchEntry<T>(key).catch(() => undefined);
        }
      }, refetchInterval);
    }
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void fetchEntry<T>(key).catch(() => undefined);
      }
    };
    if (refetchOnVisible) document.addEventListener("visibilitychange", onVisible);
    return () => {
      if (timer) window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [key, staleTime, refetchInterval, refetchOnVisible]);

  const refetch = useCallback(() => fetchEntry<T>(key, true), [key]);
  return { ...state, refetch };
}

/**
 * 乐观更新：先把界面改成新数据，再调接口；接口失败回滚到旧数据
 * 并抛错。成功后以后台刷新对齐后端真值。
 */
export async function mutateResource<T>(
  key: string,
  optimistic: T,
  request: () => Promise<unknown>,
): Promise<void> {
  const e = entry<T>(key);
  const previous = e.state.data;
  setState(e, { data: optimistic, error: undefined, updatedAt: Date.now() });
  try {
    await request();
    void fetchEntry<T>(key).catch(() => undefined);
  } catch (error) {
    setState(e, { data: previous, error });
    throw error;
  }
}

/** 手动把一份数据写进缓存（例如接口返回了最新列表）。 */
export function setResourceData<T>(key: string, data: T): void {
  setState(entry<T>(key), {
    data,
    error: undefined,
    isLoading: false,
    isRefetching: false,
    updatedAt: Date.now(),
  });
}

/** 让一份数据失效并后台刷新；没人订阅时只清时间戳。 */
export function invalidateResource(key: string): void {
  const e = entry(key);
  e.state = { ...e.state, updatedAt: 0 };
  if (e.listeners.size > 0 && e.fetcher) {
    void fetchEntry(key).catch(() => undefined);
  }
}
