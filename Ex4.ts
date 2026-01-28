function countString(input:string):number
{
     return input.length;
}
console.log(countString("test 1"));

function countStringNoSpace(input:string):number
{
     return input.trim().length;
}
console.log(countStringNoSpace("test 1"));

function CountBoth(input:string,spaces?:boolean):number
{
    let count:number;
    if(spaces){
        count = input.length;
    }else{
        count = input.trim().length;
    }
    return count;
}
console.log(CountBoth(" test1 ",true));
console.log(CountBoth(" test1 ",false));
console.log(CountBoth(" test1 "));