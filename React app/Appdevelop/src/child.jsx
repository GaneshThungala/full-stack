import Grand from './Grandchild';

const Child =({name}) => {
    console.log("child got the name",name);
    
    return (
        <div>
            {<Grand name={name}/>}
        </div>
    )
}

export default Child;