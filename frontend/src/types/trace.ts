export type Step={
    line:number
    variables:Record<string,number>
    array:number[]
    explanation?:string
}

export type Trace={
    code:string
    steps:Step[]
}