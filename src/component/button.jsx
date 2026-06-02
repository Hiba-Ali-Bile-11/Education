function Button(props){
          return<>
          <button className="bg-gray-300 px-6 py-2 rounded-lg grid-cols-2">
                    <p className="font-bold text-3xl">{props.num}</p>
                    <p>{props.defnetion}</p>
          </button>
          
          </>
}
export default Button