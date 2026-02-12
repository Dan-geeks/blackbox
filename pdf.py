from fpdf import FPDF

class PDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 14)
        self.cell(0, 10, 'Project Synopsis', 0, 1, 'C')
        self.ln(5)

    def chapter_title(self, num, label):
        self.set_font('Arial', 'B', 12)
        # Removed the blue fill color setting
        # self.set_fill_color(200, 220, 255) 
        
        # Changed the last argument from 1 (fill=True) to 0 (fill=False)
        self.cell(0, 6, f'{num} {label}', 0, 1, 'L', 0) 
        self.ln(4)

    def section_title(self, label):
        self.set_font('Arial', 'B', 11)
        self.cell(0, 6, label, 0, 1, 'L')
        self.ln(2)

    def chapter_body(self, body):
        self.set_font('Arial', '', 11)
        self.multi_cell(0, 5, body)
        self.ln()

pdf = PDF()
pdf.add_page()
pdf.set_auto_page_break(auto=True, margin=15)

# --- Content ---

pdf.set_font('Arial', 'B', 16)
pdf.multi_cell(0, 10, 'Title: Design and Implementation of an AI-Powered Smart Tank Robot with 4-DOF Manipulator', 0, 'C')
pdf.ln(10)

pdf.section_title("What it entails:")
pdf.chapter_body(
    "This project involves building an AI-powered autonomous tank robot using a Raspberry Pi controller and an onboard camera module for computer vision tasks. "
    "Unlike traditional wheeled robots, this system utilizes a caterpillar track chassis for enhanced mobility and integrates a 4-DOF (Degrees of Freedom) robotic arm for object manipulation. "
    "The Raspberry Pi is programmed using Python and the OpenCV library to control the robot's movement and vision processing. "
    "The robot employs a Client/Server (C/S) architecture to allow for real-time video transmission and remote control via a GUI application. "
    "Additionally, it incorporates infrared reflection sensors for autonomous line tracking and WS2812 RGB LEDs for visual status indication."
)

pdf.chapter_title("1.", "Design Phase")

pdf.section_title("Problem Definition:")
pdf.chapter_body(
    "The problem this project aims to solve is the limitation of traditional educational robots, which often lack the processing power to perform complex tasks like object recognition and manipulation. "
    "Basic robots typically rely on simple proximity sensors (like ultrasonic), limiting their efficiency in dynamic environments where visual identification is required. "
    "There is a need for a sophisticated yet accessible platform that integrates computer vision, mechanical manipulation, and mobility. "
    "This project seeks to address these issues by implementing a Raspberry Pi-based system capable of tracking objects, detecting motion, and handling materials autonomously."
)

pdf.section_title("Objective:")
pdf.chapter_body(
    "- Design and develop an autonomous tank robot capable of traversing various terrains using a track-based drive system.\n"
    "- Implement an object tracking and motion detection system using OpenCV and a camera module.\n"
    "- Utilize a Raspberry Pi 3B+/4 microcontroller to process video data and control the 4-DOF robotic arm.\n"
    "- Ensure precision in manipulation by programming the robotic arm to pick and place objects based on visual feedback.\n"
    "- Create a remotely controllable system using a C/S architecture for real-time video monitoring."
)

pdf.section_title("Machine Requirements:")

pdf.section_title("1. Mechanical System")
pdf.chapter_body(
    "The mechanical structure forms the physical body of the robot and houses all electronic components.\n\n"
    "Chassis:\n"
    "- Material: Acrylic plates and durable plastic track components for a lightweight yet sturdy frame.\n"
    "- Dimensions: Compact tank design suitable for desktop or floor-level operation.\n\n"
    "Wheel Configuration:\n"
    "- Caterpillar Track Drive: Unlike differential wheeled drives, this uses continuous tracks driven by DC motors. This configuration provides superior traction and the ability to rotate 360 degrees in place (zero turning radius).\n\n"
    "Manipulator:\n"
    "- 4-DOF Arm: A robotic arm with four degrees of freedom, allowing for base rotation, extension, and gripping."
)

pdf.section_title("2. Electronics and Sensors")
pdf.chapter_body(
    "Electronics manage sensor data, video processing, and motor control.\n\n"
    "Motors:\n"
    "- DC Geared Motors: Used to drive the tank tracks for high torque and stability.\n"
    "- Servos: Used for the 4-DOF robotic arm joints to provide precise angular positioning.\n\n"
    "Motor Drivers:\n"
    "- Motor HAT: A dedicated expansion board to interface the Raspberry Pi with the high-current motors and servos.\n\n"
    "Controller:\n"
    "- Microcontroller/Processor: A Raspberry Pi (Model 3B+ or 4) serves as the brain. It handles the heavy computational load required for image processing (OpenCV) and runs the server for remote connectivity."
)

pdf.section_title("3. Sensors for Perception")
pdf.chapter_body(
    "Camera Module:\n"
    "- Purpose: Captures real-time video frames for the OpenCV algorithms.\n"
    "- Function: Enables object tracking, color recognition, and motion detection.\n\n"
    "Infrared Line Trackers:\n"
    "- Purpose: Detects reflective lines on the ground.\n"
    "- Implementation: Used for the specific autonomous mode of 'Line Tracking'."
)

pdf.section_title("4. Control System and Algorithm")
pdf.chapter_body(
    "For Computer Vision (OpenCV):\n"
    "1. Image Acquisition: The camera continuously captures frames.\n"
    "2. Processing: The frame is converted to HSV color space to isolate specific colors.\n"
    "3. Decision Logic: The algorithm calculates the centroid of the detected object.\n"
    "4. Control Algorithm: A PID loop smoothes tracking movements.\n\n"
    "For Line Tracking:\n"
    "1. Sensing: IR sensors detect contrast between line and surface.\n"
    "2. Logic: Robot corrects direction based on which sensor detects the line."
)

pdf.section_title("5. Software Architecture")
pdf.chapter_body(
    "Languages: Python (for the main logic and OpenCV implementation).\n"
    "Libraries/Frameworks:\n"
    "- OpenCV: For image processing, face detection, and motion detection.\n"
    "- RPi.GPIO: For controlling the GPIO pins.\n"
    "- Socket/Flask: For implementing the Client/Server architecture."
)

pdf.section_title("6. Power Supply")
pdf.chapter_body(
    "- Battery Type: 2x 18650 Li-ion rechargeable batteries.\n"
    "- Voltage: 7.4V (nominal) for motors, regulated 5V for Raspberry Pi."
)

pdf.section_title("7. Testing and Calibration")
pdf.chapter_body(
    "- Vision Calibration: Tuning HSV values for color recognition.\n"
    "- Servo Calibration: Setting initial 'home' positions for the arm.\n"
    "- Latency Tests: Checking video transmission delay."
)

pdf.section_title("8. Optional Features")
pdf.chapter_body(
    "- WS2812 RGB LEDs: Programmable LEDs for status indication.\n"
    "- GUI Application: PC-based interface for remote control."
)

pdf.section_title("Conceptual Design")
pdf.chapter_body(
    "The RaspTank bridges simple mobility and complex AI. The tank-tread chassis houses the battery pack and drivers, while the Raspberry Pi sits centrally. "
    "The camera acts as the primary sensor ('eyes'), allowing reaction to visual stimuli. The 4-DOF arm allows physical interaction with the environment."
)

pdf.chapter_title("2.", "Development Phase")
pdf.chapter_body(
    "Prototype Development:\n"
    "1. Assembly: Acrylic chassis assembly, track tensioning, and arm construction.\n"
    "2. Power Source: Installation of high-capacity 18650 batteries.\n"
    "3. Control Systems: Flashing software to Raspberry Pi; setting up Server/Client scripts.\n"
    "4. Safety Features: Motor driver current limits and software failsafes."
)

pdf.chapter_title("3.", "Performance Evaluation")
pdf.chapter_body(
    "1. Object Tracking Accuracy: Tested by moving colored targets; evaluated by centering ability.\n"
    "2. Arm Manipulation Precision: Percentage of successful 'grip and lift' operations.\n"
    "3. Video Latency: Delay between movement and GUI display.\n"
    "4. Mobility: Ability to traverse obstacles and perform zero-radius turns."
)

pdf.chapter_title("4.", "Performance Metrics")
pdf.chapter_body(
    "1. Video Transmission Rate: Target > 20 FPS.\n"
    "2. Tracking Response Time: Target < 200ms.\n"
    "3. Arm Lifting Capacity: Ability to lift light test weights.\n"
    "4. Power Efficiency: Target > 1 hour continuous operation."
)

pdf.chapter_title("", "Conclusion")
pdf.chapter_body(
    "The Adeept RaspTank demonstrates the application of AI in embedded systems. Integrating Raspberry Pi with OpenCV allows for object tracking, motion detection, and remote monitoring. "
    "The 4-DOF manipulator allows physical interaction, simulating industrial robots. The project serves as a robust platform for autonomous navigation research."
)

pdf.ln(10)
pdf.section_title("Students Names, registration numbers and signature")
pdf.ln(10)
pdf.chapter_body("1. __________________________________  Reg: _______________")
pdf.ln(5)
pdf.chapter_body("2. __________________________________  Reg: _______________")
pdf.ln(10)
pdf.section_title("Supervisor Names and signature")
pdf.ln(10)
pdf.chapter_body("_________________________________________________________")

pdf.output("Project_Synopsis_RaspTank.pdf")
print("PDF generated successfully: Project_Synopsis_RaspTank.pdf")