import toast from "react-hot-toast"

export const HomePage = () => {

  return (
    <>
      <h1>HOme page</h1>
      <button onClick={()=>toast.success("hi")}>Click me</button>
    </>
  )
}