import toast from "react-hot-toast"

export const HomePage = () => {

  return (
    <>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      <button className="" onClick={() => toast.success("hi")}>Click me</button>
    </>
  )
}