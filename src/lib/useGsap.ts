import { useLayoutEffect, type RefObject, type DependencyList } from "react";
import { gsap } from "./gsap";

export function useGsap(scope: RefObject<HTMLElement | null>, fn: (self: gsap.Context) => void, deps: DependencyList = []) {
  useLayoutEffect(() => {
    if (!scope.current) return;
    const ctx = gsap.context(fn, scope.current);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
