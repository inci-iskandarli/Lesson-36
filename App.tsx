import Student2 from './Student2'
import Student3 from './Student3'

function App(){
  const studentdata={name: 'Inji', age: 13};
  return <div><Student2></Student2>
  <Student3 student={studentdata} />

    </div>
}

export default App