import { use } from "react"
import Controls from "./components/controls"
import { usePlayerStore } from "./store/playerStore"

function App(){
  const step=usePlayerStore((s)=> s.trace.steps[s.stepIndex])

  return(
    <div>
      <h1>CodeFlow</h1>
      <Controls />
      <p>{step.explanation}</p>
    </div>
  )
}
export default App