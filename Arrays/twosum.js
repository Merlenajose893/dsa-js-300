function twoSum(arr,target)
{
    let res=[];
    for(let i=0;i<arr.length;i++)
    {
        for(let j=0;j<i;j++)
        {
            if(arr[i]+arr[j]===target)
            {
                res.push(i,j);
            }
        }
    }
    return res;
}

console.log(twoSum([2, 7, 11, 15],9));



function twoSumMap(arr,target)
{
let map=new Map();
for(let i=0;i<arr.length;i++)
{
let needed=target-arr[i];
if(map.has(needed))
{
    return [map.get(needed),i];
}
map.set(arr[i],i);
}
return [];
}


console.log(twoSumMap([2,7,11,15],9));
