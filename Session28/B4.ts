type Callback = (value: number) => void

function displayNumbers(callback: Callback, delay: number): void {
    let count: number = 1
    setInterval(() => {
        callback(count)
        count++
    }, delay)
}

function printNumber(value: number): void {
    console.log(`Số thứ tự: ${value}`)
}

displayNumbers(printNumber, 1000)
