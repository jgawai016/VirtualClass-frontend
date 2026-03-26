import ClassNavbar from "./ClassNavbar";
import { BrowserRouter,Route,Routes } from "react-router-dom";
import Home from "../components/Home/Home";
import ClassSchedule from "../components/Teacher/ClassSchedule";
import MyClasses from "../components/Teacher/MyClasses";
import Registration from "../components/Home/Registration";
import LoginDashboard from "../components/Home/LoginDashboard";
import AdminDashboard from "../components/Admin/AdminDashboard";
import AdminUserList from "../components/Admin/AdminUserList";
import StudentDashboard from "../components/Student/StudentDashboard";
import TeacherDashboard from '../components/Teacher/TeacherDashboard';
import StudyNotes from "../components/Teacher/StudyNotes";
import ClassForm from "../components/Home/ClassForm";
import UpdateProfie from "../components/Student/UpdateProfile";
import UpdateTeacherProfile from "../components/Teacher/UpdateProfile";
import ScheduleClasses from "../components/Home/Main/ScheduleClasses";
import Enrollment from "../components/Student/Enrollment";
import ChatRoom from '../components/Home/ChatRoom';
import GuardianDashboard from "../components/Guardian/GuardianDashboard";
import ResetPassword from "../components/Home/ResetPassword";
import StudyMaterial from "../components/Student/StudyMaterial";
import GetStudentDetail from "../components/Teacher/GetStudentDetail";
import ClassDetail from '../components/Teacher/ClassDetail';
import StudentList from "../components/Teacher/StudentList";
import MyClass from "../components/Student/MyClasses";
import StudentClass from "../components/Student/StudentClass";
import AllNotes from "../components/Student/AllNotes";
import ExamQuestions from "../components/Exam/ExamQuestins";
import TeacherExamList from "../components/Teacher/ExamList";
import StudentExam from "../components/Exam/StudentExam";
import StudentExamResult from "../components/Exam/StudentExamResult";
import SchedulePage from "../components/Schedule/SchedulePage";
import TeacherDash from '../components/Streaming/TeacherDash';
import StudentLiveClass from "../components/Streaming/StudentLiveClass";
import StudentExamRessult from '../components/Exam/ExamResult';
import AllClasses from '../components/Admin/AllClasses';
import AdminAssignment from "../components/Admin/AdminAssignment";
import AllEnrolledStudents from "../components/Admin/AllEnrolledStudents";
import AdminExam from "../components/Admin/AdminExam";
import StudentSession from "../components/Student/StudentSession";
import StudentMeeting from "../components/Student/StudentMeeting";
import TeacherMeeting from "../components/Teacher/TeacherMeeting";

const ClassRouter = () => {

    return(
        <BrowserRouter>
            <ClassNavbar />
                <Routes>
                    <Route path="/" index element={<Home />}/>
                    <Route path="/test" index element={<TeacherDash />}/>
                    <Route path="/login" element={<LoginDashboard />}/>
                    <Route path="/upcomingclasses" element={<ScheduleClasses />}/>

                    <Route path="/teacher" element={<TeacherDashboard />}>
                        <Route index element={<MyClasses />} />
                        <Route path="classes" element={<MyClasses />}/>
                        <Route path="notes" element={<StudyNotes />}/>
                        <Route path="profile" element={<UpdateTeacherProfile />}/>
                        <Route path="schedule" element={<SchedulePage />}/>
                        <Route path="classschedule" element={<ClassSchedule />}/>
                        <Route path="students" element={<StudentList />}/>
                        <Route path="examlist" element={<TeacherExamList />}/>
                        <Route path="live/:classCode" element={<TeacherMeeting />} />
                        <Route path="classDetail/:classCode" element={<ClassDetail />}/>
                        <Route path="exam/:examId/questions" element={<ExamQuestions />}/>
                        <Route path="chat/:classId" element={<ChatRoom />}/>
                    </Route>

                    <Route path="/studentdashboard" element={<StudentDashboard/>}>
                        <Route index element={<Enrollment />} />
                        <Route path="profile" element={<UpdateProfie />}/>
                        <Route path="enroll" element={<Enrollment />}/>
                        <Route path="result" element={<StudentExamRessult />}/>
                        <Route path="classDetail"index element={<MyClass />}/>
                        <Route path="notes" element={<AllNotes />}/>
                        <Route path="live/:classCode" element={<StudentSession />}/>
                        <Route path="meeting/:classCode" element={<StudentMeeting />} />
                        <Route path="exam/:examId" element={<StudentExam />}/>
                        <Route path="exam/:examId/result" element={<StudentExamResult />}/>
                        <Route path="classDetail/:classCode" element={<StudentClass />}/>
                        <Route path="chat/:classId" element={<ChatRoom />} />
                    </Route>

                    <Route path="/guardiandashboard" element={<GuardianDashboard/>}>
                    </Route>

                    <Route path="/admindashboard" element={<AdminDashboard />}>  
                        <Route path="userlist" element={<AdminUserList />}/>
                        <Route path="exam" element={<AdminExam />}/>
                        <Route path="classesList" element={<AllClasses />}/>
                        <Route path="enrolledStudents" element={<AllEnrolledStudents />}/>
                        <Route path="assignment" element={<AdminAssignment />}/>
                    </Route> 

                    <Route path="/register" element={<Registration />}/>
                    <Route path="/classform" element={<ClassForm />}/>
                    <Route path="/reset-password" element={<ResetPassword />}/>
                    
                </Routes>
        </BrowserRouter>
    )
}

export default ClassRouter