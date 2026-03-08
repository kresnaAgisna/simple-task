// array of number 1 - 100
const arr = Array.from({ length: 100 }, (_, i) => i + 1);

// prime number checker
const isPrimeNumber = (n) => {
  if (n < 2) return false
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false
  }
  return true
}

const printArr = (arrInput) => {
   // reversing input array 
  const reversedArr = [...arrInput].reverse()
  
  reversedArr.forEach((num, index) => {
    // prime number check go first, because we need to remove the number 
    if (isPrimeNumber(num)) {
      reversedArr.splice(index, 1)
      return
    }
    
    // replacing number based on rules
    if (num % 3 === 0 && num % 5 === 0) {
      reversedArr[index] = 'FooBar'
    } else if (num % 3 === 0) {
      reversedArr[index] = 'Foo'
    } else if (num % 5 === 0) {
      reversedArr[index] = 'Bar'
    }
  })

  // could use join, but this seems like a pretty nice tricks
  console.log(`${reversedArr}`)
}


printArr(arr)
