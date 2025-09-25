import TaskBar from "../components/TaskBar"

export default function Home() {
  return (
    <main className="flex min-h-Ccontent flex-col items-center justify-between p-24">
      {/* <h1 className="text-4xl font-bold mb-8">Windows 11 Clone</h1>
      <p className="text-xl mb-4">This is a mock desktop. The TaskBar is at the bottom.</p> */}
      <TaskBar />
    </main>
  )
}

