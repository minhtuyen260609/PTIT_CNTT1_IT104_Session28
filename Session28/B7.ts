type Callback<T> = (value: T, index: number, array: T[]) => void

function myForEach<T>(arr: T[], callback: Callback<T>): void {
    for (let i = 0; i < arr.length; i++) {
        callback(arr[i], i, arr)
    }
}

const numbers: number[] = [1, 2, 3, 4, 5, 6]

function display(value: number, index: number, array: number[]): void {
    console.log(`Vị trí: ${index} | Phần tử: ${value} | Mảng: [${array}]`)
}

myForEach(numbers, display)
