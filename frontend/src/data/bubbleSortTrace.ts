import type {Trace} from '../types/trace'
const code = `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`

    export const bubbleSortTrace: Trace = {
  code,
  steps: [
    {
      line: 2,
      variables: {},
      array: [5, 3, 1],
      explanation: 'We start with arr = [5, 3, 1]. About to compute n = len(arr).',
    },
    {
      line: 3,
      variables: { n: 3, i: 0 },
      array: [5, 3, 1],
      explanation: 'n is 3. The outer loop starts with i = 0 (pass 1).',
    },
    {
      line: 4,
      variables: { n: 3, i: 0, j: 0 },
      array: [5, 3, 1],
      explanation: 'Inner loop: j = 0. We will compare arr[0] and arr[1].',
    },
    {
      line: 5,
      variables: { n: 3, i: 0, j: 0 },
      array: [5, 3, 1],
      explanation: 'Is arr[0] = 5 greater than arr[1] = 3? Yes.',
    },
    {
      line: 6,
      variables: { n: 3, i: 0, j: 0 },
      array: [3, 5, 1],
      explanation: 'Swapped them, arr is now [3, 5, 1].',
    },
        {
      line: 4,
      variables: { n: 3, i: 0, j: 1 },
      array: [3, 5, 1],
      explanation: 'Inner loop: j = 1. We will compare arr[1] and arr[2].',
    },
    {
      line: 5,
      variables: { n: 3, i: 0, j: 1 },
      array: [3, 5, 1],
      explanation: 'Is arr[1] = 5 greater than arr[2] = 1? Yes.',
    },
    {
      line: 6,
      variables: { n: 3, i: 0, j: 1 },
      array: [3, 1, 5],
      explanation: 'Swapped them, arr is now [3, 1, 5]. 5 has bubbled to the end.',
    },
    {
      line: 3,
      variables: { n: 3, i: 1 },
      array: [3, 1, 5],
      explanation: 'Inner loop finished. The outer loop moves to i = 1 (pass 2).',
    },
    {
      line: 4,
      variables: { n: 3, i: 1, j: 0 },
      array: [3, 1, 5],
      explanation: 'Inner loop: j = 0. We will compare arr[0] and arr[1].',
    },
    {
      line: 5,
      variables: { n: 3, i: 1, j: 0 },
      array: [3, 1, 5],
      explanation: 'Is arr[0] = 3 greater than arr[1] = 1? Yes.',
    },
    {
      line: 6,
      variables: { n: 3, i: 1, j: 0 },
      array: [1, 3, 5],
      explanation: 'Swapped them, arr is now [1, 3, 5].',
    },
    {
      line: 7,
      variables: { n: 3, i: 1, j: 0 },
      array: [1, 3, 5],
      explanation: 'Both loops are done. return arr gives [1, 3, 5].',
    },
  ],
}