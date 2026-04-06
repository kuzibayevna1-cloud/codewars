// function countSheeps(sheep) {
//     let count = 0
//     for (key of sheep) {
//         if (key == true) {
//             count = count + 1
//         }
//     }
//     return count 
// }

// console.log(countSheeps([true, true, false, true, true,false]));

// function countPositives(nums){
//     let count = 0
//     for (key of nums){
//         if (key > 0){
//             count = count + 1
//         }
//     }
// }

// console.log(countPositives([1, -5, 3, 5, 6, 8, -10 , 5]));

// function countPositives(nums){
//     let count = 0 
//     for (key of nums){
//         if (key > 0){
//             count = count + key
//         }

//     }
//     return count
// }

function countPositives(nums){
    let sumofpositive = 0
    let countofNegatives = 0
    for (key of nums){
        if (key >0){
            sumofpositive = sumofpositive +key
        }
        else if ( key < 0){
            countofNegatives = countofNegatives + 1
        }


    }
    return  [sumofpositive, countofNegatives]
}
