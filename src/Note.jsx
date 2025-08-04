import "bootstrap/dist/css/bootstrap.min.css"

const Note = (props) => {
  return (
    <>
      <div className='bg-warning p-3'>
        {props.msg}
        <input
          type="button"
          value="X"
          onClick={e => {

         
            let arr=JSON.parse(localStorage.getItem("mymsgs"))
            arr.splice(props.index,1);
            localStorage.setItem("mymsgs",JSON.stringify(arr))
            props.setMsgs(arr);
          }}
          className='btn btn-danger btn-sm float-end'
        />
      </div>
    </>
  )
}

export default Note
