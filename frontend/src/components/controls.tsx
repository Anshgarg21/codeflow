import { usePlayerStore } from "../store/playerStore";
export default function Controls(){
    const stepIndex=usePlayerStore((s)=>s.stepIndex)
    const total=usePlayerStore((s)=>s.trace.steps.length)
    const next=usePlayerStore((s)=>s.next)
    const previous=usePlayerStore((s)=>s.previous)

    return(
        <div>
            <button onClick={previous} disabled={stepIndex==0}>
                Previous
            </button>
            <span>
                {' '}
                step {stepIndex+1}/{total}{' '}
            </span>
            <button onClick={next} disabled={stepIndex === total - 1}>
                Next
            </button>
        </div>
    )
}