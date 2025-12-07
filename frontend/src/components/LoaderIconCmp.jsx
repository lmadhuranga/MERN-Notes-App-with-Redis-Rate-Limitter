import { LoaderIcon } from "lucide-react"

export const LoaderIconCmp = () => {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center">
      <LoaderIcon className="animate-spin size-10" />
    </div>
  )
}