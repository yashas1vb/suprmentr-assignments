let students = [
    {
        name: "Yashas",
        marks: [85, 90, 78]
    },
    {
        name: "Rahul",
        marks: [70, 60, 80]
    },
    {
        name: "Anjali",
        marks: [95, 88, 92]
    }
];

function calculateAverage(marks) {
    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    return sum / marks.length;
}

for (let i = 0; i < students.length; i++) {
    let avg = calculateAverage(students[i].marks);

    console.log("Name:", students[i].name);
    console.log("Marks:", students[i].marks);
    console.log("Average:", avg.toFixed(2));
    console.log("-------------------");
}