import { useState } from "react"

export default function CourseCard( {course} ) {

    const [show, setShow] = useState(false)

    return (
        <li className="list-group-item list-group-item-action" onDoubleClick={() => setShow(!show)}>
            <div className="d-flex justify-content-between">
                <p>{course.course_id} - {course.course_name} S.{course.section}</p>
                <p>{course.total_seats}/{course.enrolled_seats}</p>
            </div>
            <div className="d-flex justify-content-between">
                <div className="container-fluid p-0">
                    {course.instuctors.map((instuctor) => (
                        <span className="me-2">{instuctor}</span>
                        )
                    )}
                </div>
                <div className="d-flex gap-3">
                    <button className="btn btn-outline-primary">About</button>
                    <button className="btn btn-primary">Add</button>
                </div>
            </div>
            <p>{course.credits} หน่วยกิต</p>
            <div className={`collapse ${show ? 'show' : ''}`}>

                <table className="table">
                    <thead>
                        <tr>
                            <th scope="col">เวลา</th>
                            <th scope="col">ห้องเรียน</th>
                            <th scope="col">สอบกลางภาค</th>
                            <th scope="col">สอบปลายภาค</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                {course.class_schedule.map((schedule) => (
                                        <div>{schedule.day} {schedule.from}-{schedule.until}</div>
                                    )
                                )}
                            </td>
                            <td>
                                {course.class_schedule.map((schedule) => (
                                        <div className="col">{schedule.room}</div>
                                    )
                                )}
                            </td>
                            <td>
                                {course.exam_date.midterm ? (
                                    <>
                                        <div>Date: {course.exam_date.midterm.date}</div>
                                        <div>Time: {course.exam_date.midterm.from}-{course.exam_date.midterm.until}</div>
                                    </>
                                ) : ''}
                            </td>
                            <td>
                                {course.exam_date.final ? (
                                    <>
                                        <div>Date: {course.exam_date.final.date}</div>
                                        <div>Time: {course.exam_date.final.from}-{course.exam_date.final.until}</div>
                                    </>
                                ) : ''}
                            </td>
                        </tr>
                    </tbody>
                </table>

            </div>
        </li>
    )
}