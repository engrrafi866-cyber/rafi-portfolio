import PageLayout from "../../components/PageLayout";
import Link from "next/link";

export const metadata = {
  title: "SCCANGPS | School Management System",
  description: "A planned school administration platform by Rafi Ahammed Ullas."
};

const modules = [
  ["Student management", "Student profiles, admission, guardians, class and section assignment."],
  ["Attendance", "Daily attendance, absence records, leave requests and reports."],
  ["Academic management", "Classes, subjects, teachers, timetables, exams, grades and report cards."],
  ["Fees and accounts", "Fee structures, invoices, payments, dues, receipts and financial summaries."],
  ["Staff and HR", "Teacher and staff profiles, roles, attendance and payroll planning."],
  ["Parent and student portal", "Role-based access to notices, attendance, results and fee status."],
  ["Communication", "Notices, announcements, event calendar and optional SMS/email integration."],
  ["Administration and security", "Role permissions, audit logs, backups, data privacy and secure sign-in."]
];

export default function SchoolManagementPage() {
  return (
    <PageLayout
      eyebrow="PLANNED PLATFORM"
      title="SCCANGPS — School Management System"
      intro="এই অংশটি ভবিষ্যতে একটি পূর্ণাঙ্গ School Management System হিসেবে তৈরি করা হবে। বর্তমানে এটি পরিকল্পনা পর্যায়ে—এখানে এখনো কোনো শিক্ষার্থী, শিক্ষক, ফি বা ফলাফলের কার্যকর ডেটাবেস নেই।"
    >
      <section className="info-card project-guidelines">
        <h2>প্রস্তাবিত মডিউলসমূহ</h2>
        <div className="two-column-grid">
          {modules.map(([title, description]) => (
            <article className="skill-item" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="prose-section">
        <h2>শুরু করার আগে যা নির্ধারণ করতে হবে</h2>
        <ul className="value-list">
          <li>স্কুলের নাম, ঠিকানা, লোগো, শিক্ষাবর্ষ ও শাখার সংখ্যা।</li>
          <li>কোন কোন ব্যবহারকারী থাকবে—Super Admin, Principal, Teacher, Accountant, Student, Guardian।</li>
          <li>ক্লাস, সেকশন, শিফট, গ্রুপ, বিষয় ও পরীক্ষা পদ্ধতি।</li>
          <li>ভর্তি, উপস্থিতি, বেতন/ফি, ফলাফল ও রিপোর্টের নিয়ম।</li>
          <li>বাংলা/ইংরেজি ইন্টারফেস, SMS/ইমেইল প্রয়োজন এবং ডেটা ব্যাকআপ নীতি।</li>
        </ul>
      </section>
      <p className="inline-links"><Link href="/">মূল মেনুতে ফিরে যান →</Link></p>
    </PageLayout>
  );
}
