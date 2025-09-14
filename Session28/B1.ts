type Callback = (result: number) => void;

function calculate(a: number, b: number, callback: Callback): void {
    const sum: number = a + b;
    callback(sum);
}

function printResult(result: number): void {
    console.log("Kết quả là:", result);
}

calculate(5, 7, printResult);
