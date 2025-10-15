🧠 Manosaathi-Digital Mental Health & Psychological Support System for Students

A secure, anonymous, and AI-assisted platform for mental wellness in higher education.

🌍 Overview

This project aims to address the growing mental health concerns among college students by providing an anonymous, accessible, and stigma-free digital support platform. The system combines AI-driven self-help tools, peer support forums, counsellor booking, and data analytics to improve student well-being and institutional response.

🚀 Features
🗣️ AI-Guided First-Aid Support

Interactive chatbot provides initial emotional support and coping strategies.

Offers screening through PHQ-9 / GAD-7 tools.

Suggests professional help when high-risk patterns are detected.

🔒 Anonymous & Secure User Experience

No personal identity required for basic usage.

End-to-end encrypted communication channels.

Secure JWT authentication for optional user accounts.

📅 Confidential Booking System

Students can book private sessions with on-campus counsellors.

Integration with institutional support and helplines.

Admin verification for counsellor credentials.

🧩 Psychoeducational Resource Hub

Mental health articles, meditation audios, and awareness videos.

Multilingual resources (English, Hindi, and regional languages).

Daily wellness tips and self-assessment tools.

💬 Peer Support Platform

Moderated peer-to-peer forum for students.

Volunteers trained in basic psychological first aid.

Anonymous posting and community guidelines enforcement.

Reporting and moderation dashboard.

📊 Admin & Counsellor Dashboard

Visual insights into mental health trends (anonymized).

Track usage statistics and engagement analytics.

Manage counsellors, volunteers, and reported posts.

🏗️ Tech Stack
| Category                    | Technologies                                         |
| --------------------------- | ---------------------------------------------------- |
| **Frontend**                | React.js, Tailwind CSS, Axios                        |
| **Backend**                 | Node.js, Express.js, Socket.io                       |
| **Database**                | MongoDB, Mongoose                                    |
| **Authentication**          | JWT, bcrypt.js                                       |
| **AI / Chatbot**            | OpenAI API (or custom NLP model)                     |
| **Real-Time Communication** | Socket.io (for peer-to-peer chat & support sessions) |
| **Deployment**              | Render / Vercel / MongoDB Atlas                      |
| **Version Control**         | Git & GitHub                                         |

# 1️⃣ Clone the repository
git clone https://github.com/Shreya-kumari7184/Manosaathi_MindFriend.git

# 2️⃣ Install dependencies for backend
cd server
npm install

# 3️⃣ Install dependencies for frontend
cd ../client
npm install

# 4️⃣ Create .env file in client directory
VITE_API_URL=http://localhost:5000/api
VITE_ENVIRONMENT=development

# 4️⃣ Create .env file in server directory
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_Gemini_api_key

# 5️⃣ Run backend
cd server
npm run dev

# 6️⃣ Run frontend
cd ../client
npm run dev


Access the app at 👉 http://localhost:5173/

🧑‍🤝‍🧑 User Roles
Role	Description
Student (Anonymous)	Access chatbot, resources, and peer support anonymously.
Counsellor	Manage sessions, view appointments, respond to students securely.
Volunteer	Moderate peer support forum and assist students.
Admin	Manage counsellors, volunteers, and generate analytics reports.
🔐 Data Privacy & Ethics

Anonymous participation for users to reduce stigma.

Data encrypted and anonymized before storage.

Strict compliance with ethical standards and data protection norms.

📈 Future Enhancements

AI-based mood tracking and sentiment analysis.

Integration with wearable device APIs for stress detection.

Offline access and college-level data dashboards.

Gamified wellness challenges.