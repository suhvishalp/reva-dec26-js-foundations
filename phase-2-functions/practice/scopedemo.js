const company = "Deesha";

function outer() {

    const department = "Testing";

    function inner() {

        const employee = "Vishal";

        console.log(employee);
        console.log(department);
        console.log(company);
    }

    inner();
}

outer();

console.log(employee)