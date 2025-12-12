import { Component } from 'react';

interface StudentProps {
    student: {name: string;
    age: number;}
}

class Student3 extends Component <StudentProps> {
    render(){
        return (
            <p>
                Name: {this.props.student.name}, Age: {this.props.student.age}
            </p>
        );
    }
}

export default Student3;