# J-Mind 🧠 

An intelligent, full-stack Agentic AI chatbot that leverages the power of Large Language Models to autonomously interact with backend services and databases. 

## 🚀 Overview

J-Mind is a modern AI-driven application designed to go beyond basic chat. By utilizing Agentic AI and tool-calling capabilities, the chatbot can understand user intent and autonomously trigger backend Java services to retrieve real-time data from a MySQL database. The project features a sleek, responsive frontend built with React and Tailwind CSS, communicating seamlessly with a robust Spring Boot backend.

## ✨ Key Features

*   **Interactive Conversational UI:** A highly responsive and intuitive chat interface managing asynchronous client-side state for seamless AI interactions.
*   **Agentic AI Tool-Calling:** Integrates Google Gemini LLM via Spring AI to autonomously make decisions and trigger specific backend functions based on conversational context.
*   **Dynamic Data Retrieval:** Queries records directly from a MySQL database using Spring Data JPA and Hibernate based on AI-driven tool execution.
*   **Real-Time RESTful API:** Smooth and efficient communication between the React frontend and the Spring Boot backend.
*   **Modern Frontend Architecture:** Built with Vite for rapid development and custom-styled with Tailwind CSS for pixel-perfect responsiveness.

## 🛠️ Tech Stack

*   **Frontend:** React.js, Vite, Tailwind CSS
*   **Backend:** Java, Spring Boot, Spring Data JPA, Hibernate
*   **AI & Database:** Spring AI, Google Gemini LLM, MySQL

## ⚙️ Architecture & Data Flow

1.  **User Input:** The user submits a prompt through the React frontend interface.
2.  **API Communication:** The client asynchronously manages state and sends a REST API request to the Spring Boot backend.
3.  **LLM Processing:** Spring AI routes the prompt to the Google Gemini LLM.
4.  **Autonomous Tool Calling:** If the LLM determines it needs specific backend data to fulfill the user's request, it autonomously triggers the registered Java services.
5.  **Database Execution:** The Java backend executes the necessary queries against the MySQL database via Hibernate.
6.  **Response Synthesis:** The LLM synthesizes the retrieved database records into a natural, contextual response and sends it back to the client interface.

## 💻 Getting Started

### Prerequisites
*   Node.js & npm (for frontend)
*   Java 17+ & Maven/Gradle (for backend)
*   MySQL Server
*   Google Gemini API Key

### Installation

**1. Clone the repository:**
`git clone https://github.com/shravanikasar04/J-Mind.git`
`cd J-Mind`

**2. Backend Setup (Spring Boot):**
*   Navigate to the backend directory.
*   Update your `application.properties` or `application.yml` with your MySQL credentials and Google Gemini API Key:
    `spring.datasource.url=jdbc:mysql://localhost:3306/your_database_name`
    `spring.datasource.username=root`
    `spring.datasource.password=your_password`
    `spring.ai.vertex.ai.gemini.api-key=YOUR_GEMINI_API_KEY`
*   Run the Spring Boot application using your IDE (IntelliJ IDEA) or via command line.

**3. Frontend Setup (React/Vite):**
*   Navigate to the frontend directory.
*   Install the required dependencies:
    `npm install`
*   Start the development server:
    `npm run dev`

---
*Developed by [Shravani Kasar](https://github.com/shravanikasar04)*
