let flag:boolean = true;
console.log("My boolean is: " + flag);

let myString: string = "Jun";
console.log("My name is: " + myString);

let myNumber:number = 5;
console.log("The value of my number is: " + myNumber);

let myArray:number[] = [2,4,5];
for(let i=0;i<myArray.length;i++){
    console.log("Item: " + myArray[i] + " is in myArray");
}

let myArray2:Array<string> = ["Hello","Hi","Bye"];
myArray2.forEach(function(item){
    console.log(item)
})

let unknown:any = "shabikai";
console.log("The value of unknown is: " + unknown);