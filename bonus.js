let findK = function(arr, k) {
    let num = 1;
    let i = 0;

    while (k > 0) {
        if (i < arr.length && arr[i] === num) {
            i++;
        } else {
            k--;
        }
        num++;
    }
    return num - 1;
};

console.log(findK([2, 3, 4, 7, 11],5));