import { lazy, Suspense } from "react"

const Scene3D = lazy(() => import("./Scene3D"))

export default function LazyScene3D() {
  return (
    <Suspense fallback={null}>
      <Scene3D />
    </Suspense>
  )
}
