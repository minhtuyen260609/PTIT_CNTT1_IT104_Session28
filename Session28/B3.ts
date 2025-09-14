type Callback = (value: number) => void

function processArray(arr: number[], callback: Callback): void {
    arr.forEach((value: number, index: number) => {
        setTimeout(() => callback(value), (index + 1) * 1000)
    })
}

function printElement(value: number): void {
    console.log(`Phần tử: ${value}`)
}

processArray([1, 2, 3, 4, 5], printElement)
