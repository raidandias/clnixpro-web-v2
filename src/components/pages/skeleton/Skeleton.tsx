import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

interface SkeletonLoaderProps {
  count?: number
}

// Simple loading skeleton wrapper. Defaults to a single line; pass `count` for more.
export default function SkeletonLoader({ count = 1 }: SkeletonLoaderProps) {
  return <Skeleton count={count} />
}