type Callback<T> = (value: T, search: T) => boolean

function myFilter<T>(arr: T[], search: T, callback: Callback<T>): T[] {
    const result: T[] = []
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], search)) {
            result.push(arr[i])
        }
    }
    return result
}

const numbers: number[] = [1, 2, 2, 3, 4, 5, 6]

function callback(value: number, search: number): boolean {
    return value === search
}

console.log(myFilter(numbers, 2, callback))
console.log(myFilter(numbers, 10, callback))
