import Child from './child'
const Parent=({name}) => {
    console.log("parent",name);
    
    return(
        
            <Child name={name}/>
        
    )
}
export default Parent;