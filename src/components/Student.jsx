import React, { useState } from 'react'

const Student = () => {
    const [id, setId] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [PhoneNo, setPhoneNo] = useState('')
    const [BatchNo, setBatchNo] = useState('')
    const [students, setStudents] = useState([])
    const saveStudent = (e) => {
        e.preventDefault();
        const student = { id, name, email,PhoneNo,BatchNo}
        console.log(student);
        setStudents([...students, student]);
        setId('');
        setName('');
        setEmail('');
        setPhoneNo('');
        setBatchNo('');

    }
    const deleteStudentById = (studentId) => {
        return () => {
            const filteredStudents = students.filter(student => student.id !== studentId);
            setStudents(filteredStudents);
        }
    }
    const editStudent = (studentId) => {
        return () => {
            const studentToEdit = students.find(student => student.id === studentId);   
            if (studentToEdit) {
                setId(studentToEdit.id);
                setName(studentToEdit.name);
                setEmail(studentToEdit.email);
                setPhoneNo(studentToEdit.PhoneNo);
                setBatchNo(studentToEdit.BatchNo);
                const filteredStudents = students.filter(student => student.id !== studentId);
                setStudents(filteredStudents);
            }
        }
    }
    return (
        <div className='container'>
            <h1
            style={{textAlign:'center',color:'green',border:'2px solid black',padding:'10px'}}
            >React Js Array CRUD Operations</h1>
            <div className='row'>
                <div className='col-md-4'>
                    <div className='card'>
                        <div className="card-header">
                            <h2>Create Student</h2>
                        </div>
                        <div className='card-body'>
                            <form>
                                <div className='form-group mb-2'>
                                    <input type="text" className='form-control' placeholder='Enter Id'
                                        value={id} onChange={(e) => setId(e.target.value)} />
                                </div>
                                <div className='form-group mb-2'>
                                    <input type="text" className='form-control' placeholder='Enter Name'
                                        value={name} onChange={(e) => setName(e.target.value)} />
                                </div>
                                <div className='form-group mb-2'>
                                    <input type="email" className='form-control' placeholder='Enter Email'
                                        value={email} onChange={(e) => setEmail(e.target.value)} />
                                </div>
                                <div className='form-group mb-2'>
                                    <input type="PhoneNo" className='form-control' placeholder='Enter PhoneNo'
                                        value={PhoneNo} onChange={(e) => setPhoneNo(e.target.value)} />
                                </div>
                                <div className='form-group mb-2'>
                                    <input type="BatchNo" className='form-control' placeholder='Enter BatchNo'
                                        value={BatchNo} onChange={(e) => setBatchNo(e.target.value)} />
                                </div>
                                <div className='form-group mb-2'>
                                    <button className='btn btn-primary'
                                        onClick={(e) => saveStudent(e)}
                                    >Submit</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className='col-md-8'>
                    <div className='card'>
                        <div className='card-header'>
                            <h2>Student List</h2>
                        </div>
                        <div className='card-body'>

                            <table className='table table-striped'>
                                <thead>
                                    <tr>
                                        <th>Id</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Phone number</th>
                                        <th>Batch number</th>
                                        <th>Actions</th>
                                        
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        students.map((student, index) => <tr key={index}>
                                            <td>{student.id}</td>
                                            <td>{student.name}</td>
                                            <td>{student.email}</td>
                                            <td>{student.PhoneNo}</td>
                                            <td>{student.BatchNo}</td>
                                            <td>
                                                <button className='btn btn-info btn-sm me-2'
                                                onClick={editStudent(student.id)}
                                                >Edit</button>
                                                <button className='btn btn-danger btn-sm'
                                                onClick={deleteStudentById(student.id)}
                                                >Delete</button>
                                            </td>
                                        </tr>)
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Student
