// var x = 5;
// let x = 6;
// const z = 7;


// console.log(x,y,z);

// var var1=1;
// let var2=2;
// const var3=3;

// //console.log(var1);

// var1=5;
// console.log(var1);
// var2=5;
// console.log(var2);
// var3=5;
// console.log(var3);

function testVariables(param){
    if(param){//sau param ===true sau !param pt fals
    var var1=1;
    let var2=2;
    const var3=3;
    }

    console.log(var1);
    console.log(var2);
    console.log(var3);
}

const testVariables2 = (param) => {
     if(param){//sau param ===true sau !param pt fals
    var var1=1;
    let var2=2;
    const var3=3;
    }

    console.log(var1);
    console.log(var2);
    console.log(var3);
}

//testVariables(true);
testVariables2(true);