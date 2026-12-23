import java.util.ArrayList;

public class StudentService {

    private ArrayList<Student> students = new ArrayList<>();

    // Add Student
    public void addStudent(Student student) {

        for (Student s : students) {
            if (s.getStudentId() == student.getStudentId()) {
                System.out.println("Student ID already exists!");
                return;
            }
        }

        students.add(student);
        System.out.println("Student Added Successfully!");
    }

    // View Students
    public void viewStudents() {

        if (students.isEmpty()) {
            System.out.println("No Students Found!");
            return;
        }

        for (Student s : students) {
            System.out.println("ID: " + s.getStudentId());
            System.out.println("Name: " + s.getStudentName());
            System.out.println("Department: " + s.getDepartment());
            System.out.println("--------------------");
        }
    }

    // Search Student
    public void searchStudent(int id) {

        for (Student s : students) {
            if (s.getStudentId() == id) {
                System.out.println("Student Found!");
                System.out.println("Name: " + s.getStudentName());
                System.out.println("Department: " + s.getDepartment());
                return;
            }
        }

        System.out.println("Student Not Found!");
    }

    // Update Student
    public void updateStudent(int id, String name, String department) {

        for (Student s : students) {
            if (s.getStudentId() == id) {
                s.setStudentName(name);
                s.setDepartment(department);

                System.out.println("Student Updated Successfully!");
                return;
            }
        }

        System.out.println("Student Not Found!");
    }

    // Delete Student
    public void deleteStudent(int id) {

        for (int i = 0; i < students.size(); i++) {

            if (students.get(i).getStudentId() == id) {
                students.remove(i);
                System.out.println("Student Deleted Successfully!");
                return;
            }
        }

        System.out.println("Student Not Found!");
    }
}