"use client"; 
 

import Image from "next/image";
import ThemeSwitch from "@/components/theme-switch";
import { generalData as initialGeneralData } from "@/data/general";
import { contentData } from "@/data/content";
import type { Content } from "@/data/content";
import React, { useState } from "react";

type ContentProps = Content;

const Content: React.FC<ContentProps & {
  onDeleteItem?: (sectionTitle: string, index: number) => void;
  onAddItem?: (sectionTitle: string) => void;
  onEditItem?: (sectionTitle: string, index: number, key: string, value: string) => void;
}> = ({ title, items, onDeleteItem, onAddItem, onEditItem }) => {
  return (
    <section className="my-14 text-sm">
      <h3 className="mb-6">{title}</h3>
      <div className="flex flex-col gap-6">
        {items.map((item: any, index: number) => (
          <div className="flex group" key={index}>
            <div className="mr-8 max-w-[100px] w-full text-slate-400 dark:text-slate-400">
              {(title === "Work Experience" || title === "Education") ? (
                <input
                  className="bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full transition"
                  value={item.date}
                  onChange={e => onEditItem && onEditItem(title, index, "date", e.target.value)}
                  placeholder="Date"
                />
              ) : item.date}
            </div>
            <div className="flex flex-col flex-1">
              {(title === "Work Experience" || title === "Education") ? (
                <input
                  className="bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full transition"
                  value={item.title}
                  onChange={e => onEditItem && onEditItem(title, index, "title", e.target.value)}
                  placeholder="Title"
                  style={{ marginBottom: 2 }}
                />
              ) : <h4>{item.title}</h4>}
              {(title === "Work Experience" || title === "Education") ? (
                <input
                  className="text-slate-600 dark:text-gray-400 bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full transition"
                  value={item.subTitle}
                  onChange={e => onEditItem && onEditItem(title, index, "subTitle", e.target.value)}
                  placeholder="Subtitle"
                  style={{ marginBottom: 0 }}
                />
              ) : <p className="text-slate-600 dark:text-gray-400">{item.subTitle}</p>}
              {(title === "Work Experience" || title === "Education") ? (
                <textarea
                  className="mt-2 text-slate-600 dark:text-gray-400 bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full transition"
                  value={item.description}
                  onChange={e => onEditItem && onEditItem(title, index, "description", e.target.value)}
                  placeholder="Description"
                  rows={2}
                />
              ) : item.description ? (
                <p className="text-slate-600 dark:text-gray-400 mt-2">{item.description}</p>
              ) : null}
            </div>
            {/* Delete button, only for Work Experience and Education */}
            {(title === "Work Experience" || title === "Education") && onDeleteItem && (
              <button
                className="ml-2 w-9 h-9 flex items-center justify-center rounded-full bg-white/70 dark:bg-neutral-800/70 hover:bg-red-100 dark:hover:bg-red-900 shadow-sm hover:shadow-lg transition-transform duration-150 hover:scale-110 border-none"
                onClick={() => onDeleteItem(title, index)}
                type="button"
                title="Delete"
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="11" cy="11" r="10" fill="currentColor" className="text-white dark:text-neutral-800"/>
                  <path d="M8 8L14 14" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M14 8L8 14" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>
      {/* Add button, only for Work Experience and Education */}
      {(title === "Work Experience" || title === "Education") && onAddItem && (
        <button
          className="mt-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/70 dark:bg-neutral-800/70 hover:bg-blue-100 dark:hover:bg-blue-900 shadow-sm hover:shadow-lg transition-transform duration-150 hover:scale-110 border-none"
          onClick={() => onAddItem(title)}
          type="button"
          title="Add"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11" cy="11" r="10" fill="currentColor" className="text-white dark:text-neutral-800"/>
            <path d="M11 7V15" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
            <path d="M7 11H15" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      )}
    </section>
  );

}
// 组件结束，无需额外括号
export default function Home() {
  // ...existing code...
  // ...existing code...

  const [generalData, setGeneralData] = useState(initialGeneralData);
  const [contents, setContents] = useState(contentData);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  React.useEffect(() => {
    if (generalData.name && generalData.jobTitle) {
      document.title = `${generalData.name} - ${generalData.jobTitle}`;
    } else if (generalData.name) {
      document.title = generalData.name;
    } else {
      document.title = "Resume";
    }
  }, [generalData.name, generalData.jobTitle]);

  // 编辑某项内容
  const handleEditItem = (sectionTitle: string, index: number, key: string, value: string) => {
    setContents((prev) =>
      prev.map((section) =>
        section.title === sectionTitle
          ? {
              ...section,
              items: section.items.map((item, i) =>
                i === index ? { ...item, [key]: value } : item
              ),
            }
          : section
      )
    );
  };

  // 通用输入处理
  const handleGeneralChange = (key: string, value: string) => {
    setGeneralData((prev) => ({ ...prev, [key]: value }));
  };

  // 头像上传处理
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setAvatarPreview(result);
      setGeneralData((prev) => ({ ...prev, avatar: result }));
    };
    reader.readAsDataURL(file);
  };
  // 联系方式编辑
  const handleContactChange = (index: number, key: string, value: string) => {
    setGeneralData((prev) => ({
      ...prev,
      contacts: prev.contacts.map((contact, i) =>
        i === index ? { ...contact, [key]: value } : contact
      ),
    }));
  };

  // 删除某项
  const handleDeleteItem = (sectionTitle: string, index: number) => {
    setContents((prev) =>
      prev.map((section) =>
        section.title === sectionTitle
          ? { ...section, items: section.items.filter((_, i) => i !== index) }
          : section
      )
    );
  };

  // 新增项
  // 联系方式删除
  const handleDeleteContact = (index: number) => {
    setGeneralData((prev) => ({
      ...prev,
      contacts: prev.contacts.filter((_, i) => i !== index),
    }));
  };

  // 联系方式新增
  const handleAddContact = () => {
    setGeneralData((prev) => ({
      ...prev,
      contacts: [
        ...prev.contacts,
        {
          label: "",
          value: "",
          href: "",
        },
      ],
    }));
  };
  const handleAddItem = (sectionTitle: string) => {
    setContents((prev) =>
      prev.map((section) =>
        section.title === sectionTitle
          ? {
              ...section,
              items: [
                ...section.items,
                {
                  date: "Enter date",
                  title: "Enter title",
                  subTitle: "Enter subtitle",
                  description: "Enter description",
                },
              ],
            }
          : section
      )
    );
  };

  // 联系方式删除

  // 联系方式删除

  // 静态HTML模板函数
  const generateStaticHtml = () => {
    // 头像
    const avatarHtml = generalData.avatar ? `<img src='${generalData.avatar}' alt='Avatar' class='w-20 h-20 rounded-full object-cover mb-4'/>` : "";
    // 网站（可点击，自动换行）
    const websiteHtml = generalData.website ? `<div class='text-sm text-slate-400 mt-1 break-all'><a href='${generalData.website.startsWith('http') ? generalData.website : 'https://' + generalData.website}' target='_blank' rel='noopener' class='hover:underline break-all'>${generalData.website}</a></div>` : "";
    // 联系方式（支持链接，自动换行）
    const contactsHtml = generalData.contacts.map(contact => `
      <div class='flex items-center mb-3'>
        <span class='mr-4 max-w-[100px] w-full text-slate-400 text-sm break-all'>${contact.label}</span>
        <span class='flex-1 text-slate-900 text-sm break-all'>${contact.href ? `<a href='${contact.href}' target='_blank' rel='noopener' class='hover:underline break-all'>${contact.value}</a>` : contact.value}</span>
      </div>
    `).join("");
    // 内容区块（description支持换行和自动换行）
    const sectionsHtml = contents.map(section => `
      <section class='my-14 text-sm'>
        <h3 class='mb-6 text-slate-900'>${section.title}</h3>
        <div class='flex flex-col gap-6'>
          ${section.items.map(item => `
            <div class='flex group items-start'>
              <div class='mr-8 max-w-[100px] w-full text-slate-400 break-all'>${item.date || ""}</div>
              <div class='flex flex-col flex-1 min-w-0'>
                <h4 class='font-semibold text-slate-900 mb-1 break-all'>${item.title || ""}</h4>
                <p class='text-slate-600 mb-1 break-all'>${item.subTitle || ""}</p>
                ${item.description ? `<pre class='text-slate-600 mt-2 whitespace-pre-wrap break-words w-full' style='word-break:break-word;'>${item.description}</pre>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `).join("");
    // About
    const aboutHtml = generalData.about ? `<section class='my-9 text-sm'><h3 class='mb-1 text-slate-900'>About</h3><div class='text-slate-600'>${generalData.about}</div></section>` : "";
    // 拼接
    return `<!DOCTYPE html>
      <html lang='en'>
      <head>
        <meta charset='UTF-8'/>
        <meta name='viewport' content='width=device-width,initial-scale=1.0'/>
        <title>${generalData.name ? generalData.name : "Resume"}${generalData.jobTitle ? " - " + generalData.jobTitle : ""}</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          body { background: #f8fafc; font-family: 'Inter', 'Arial', sans-serif; transition: background 0.3s, color 0.3s; color: #0f172a; }
          .dark body { background: #18181b; color: #e5e7eb; }
          .dark .text-slate-900 { color: #e5e7eb !important; }
          .dark .text-slate-600 { color: #cbd5e1 !important; }
          .dark .text-slate-400 { color: #94a3b8 !important; }
          .dark .bg-white\/70 { background-color: rgba(24,24,27,0.7) !important; }
          /* fallback basic styles for clarity if CDN fails */
          .max-w-xl { max-width: 36rem; }
          .mx-auto { margin-left: auto; margin-right: auto; }
          .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
          .py-20 { padding-top: 5rem; padding-bottom: 5rem; }
          .font-light { font-weight: 300; }
          .rounded-full { border-radius: 9999px; }
          .object-cover { object-fit: cover; }
          .text-xl { font-size: 1.25rem; }
          .text-slate-900 { color: #0f172a; }
          .text-slate-600 { color: #475569; }
          .text-slate-400 { color: #94a3b8; }
          .text-sm { font-size: 0.875rem; }
          .mb-0\.5 { margin-bottom: 0.125rem; }
          .mb-1 { margin-bottom: 0.25rem; }
          .mb-6 { margin-bottom: 1.5rem; }
          .my-9 { margin-top: 2.25rem; margin-bottom: 2.25rem; }
          .my-14 { margin-top: 3.5rem; margin-bottom: 3.5rem; }
          .flex { display: flex; }
          .flex-col { flex-direction: column; }
          .gap-6 { gap: 1.5rem; }
          .ml-4 { margin-left: 1rem; }
        </style>
      </head>
      <body>
        <button id="theme-switch" style="position:fixed;top:24px;right:24px;z-index:10;width:40px;height:40px;border-radius:9999px;background:rgba(255,255,255,0.7);border:none;box-shadow:0 2px 8px #0002;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background 0.2s;" title="Toggle theme" onclick="toggleTheme()">
          <span id="theme-icon">
            <svg id="sun" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;">
              <circle cx="11" cy="11" r="5" fill="#facc15"/>
              <g stroke="#facc15" stroke-width="2">
                <line x1="11" y1="1" x2="11" y2="4"/>
                <line x1="11" y1="18" x2="11" y2="21"/>
                <line x1="1" y1="11" x2="4" y2="11"/>
                <line x1="18" y1="11" x2="21" y2="11"/>
                <line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/>
                <line x1="15.66" y1="15.66" x2="17.78" y2="17.78"/>
                <line x1="4.22" y1="17.78" x2="6.34" y2="15.66"/>
                <line x1="15.66" y1="6.34" x2="17.78" y2="4.22"/>
              </g>
            </svg>
            <svg id="moon" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:none;">
              <circle cx="11" cy="11" r="10" fill="#18181b"/>
              <path d="M16 11a5 5 0 1 1-10 0 5 5 0 0 1 10 0z" fill="#facc15"/>
            </svg>
          </span>
        </button>
        <script>
          function toggleTheme() {
            document.documentElement.classList.toggle('dark');
            updateThemeIcon();
          }
          function updateThemeIcon() {
            const isDark = document.documentElement.classList.contains('dark');
            document.getElementById('sun').style.display = isDark ? 'none' : 'block';
            document.getElementById('moon').style.display = isDark ? 'block' : 'none';
          }
          document.getElementById('theme-switch').addEventListener('click', function() {
            setTimeout(updateThemeIcon, 10);
          });
          window.addEventListener('DOMContentLoaded', updateThemeIcon);
        </script>
        <main class='max-w-xl mx-auto px-6 py-20 relative min-h-screen font-light'>
          <section class='flex items-center'>
            ${avatarHtml}
            <div class='ml-4 flex flex-col justify-center h-20'>
              <div class='mb-0.5 text-xl text-slate-900'>${generalData.name || ""}</div>
              <div class='text-slate-600 text-sm'>${generalData.jobTitle || ""}</div>
              ${websiteHtml}
            </div>
          </section>
          ${aboutHtml}
          ${sectionsHtml}
          <section class='my-14 text-sm'>
            <h3 class='mb-6 text-slate-900'>Contact</h3>
            <div class='flex flex-col gap-6'>
              ${contactsHtml}
            </div>
          </section>
        </main>
      </body>
      </html>`;
  };

  // 下载静态HTML
  const handleDownload = () => {
    const html = generateStaticHtml();
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "index.html";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);

    // Modern modal content (English)
    const modal = document.createElement("div");
    modal.style.position = "fixed";
    modal.style.top = "0";
    modal.style.left = "0";
    modal.style.width = "100vw";
    modal.style.height = "100vh";
    modal.style.background = "rgba(30,41,59,0.18)";
    modal.style.zIndex = "9999";
    modal.style.display = "flex";
    modal.style.alignItems = "center";
    modal.style.justifyContent = "center";
    modal.innerHTML = `
      <div style="background:#fff;padding:28px 24px;border-radius:18px;max-width:360px;width:92vw;box-shadow:0 8px 32px #33415522;text-align:left;position:relative;font-family:Inter,Arial,sans-serif;word-break:break-word;overflow-wrap:break-word;">
        <button id="close-modal-btn" style="position:absolute;top:18px;right:18px;width:32px;height:32px;border-radius:9999px;background:#f1f5f9;border:none;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px #0001;cursor:pointer;transition:background 0.2s;font-size:1.3rem;color:#64748b;">
          <span style="font-size:1.5rem;line-height:1;">×</span>
        </button>
        <h2 style="font-size:1.18rem;font-weight:600;margin-bottom:18px;color:#0f172a;letter-spacing:-0.5px;">Deploy to GitHub Pages</h2>
        <div style="font-size:1rem;line-height:1.7;margin-bottom:18px;color:#334155;">
          <div style="margin-bottom:10px;display:flex;align-items:flex-start;gap:8px;">
            <span style="font-size:1.1rem;">①</span>
            <span style="word-break:break-word;overflow-wrap:break-word;">Create a public repository (e.g. <b>resume</b>).</span>
          </div>
          <div style="margin-bottom:10px;display:flex;align-items:flex-start;gap:8px;">
            <span style="font-size:1.1rem;">②</span>
            <span style="word-break:break-word;overflow-wrap:break-word;">Upload the downloaded <b>index.html</b> to the root of your repository.</span>
          </div>
          <div style="margin-bottom:10px;display:flex;align-items:flex-start;gap:8px;">
            <span style="font-size:1.1rem;">③</span>
            <span style="word-break:break-word;overflow-wrap:break-word;">Go to <b>Settings → Pages → Source</b>, select <b>main</b> branch and <b>root</b> folder, then save.</span>
          </div>
          <div style="margin-bottom:10px;display:flex;align-items:flex-start;gap:8px;">
            <span style="font-size:1.1rem;">④</span>
            <span style="word-break:break-word;overflow-wrap:break-word;">After a few minutes, visit <b>https://yourusername.github.io/repositoryname/</b> to see your resume.</span>
          </div>
        </div>
        <div style="font-size:0.97rem;color:#64748b;margin-bottom:8px;word-break:break-word;overflow-wrap:break-word;">To use a custom domain, add it in Pages settings.</div>
        <div style="font-size:0.97rem;color:#64748b;margin-bottom:8px;word-break:break-word;overflow-wrap:break-word;">If you see old content, refresh or redeploy.</div>
        <div style="margin-top:18px;font-size:0.7rem;color:#334155;text-align:center;word-break:break-word;overflow-wrap:break-word;">
          Made with ♥ in Boston © <a href="https://jin.cr" target="_blank" style="color:#2563eb;text-decoration:underline;">Chenran Jin</a>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    const closeModalBtn = document.getElementById("close-modal-btn");
    if (closeModalBtn) {
      closeModalBtn.onclick = function() {
        document.body.removeChild(modal);
      };
    }
  };

  return (
    <>
      <main className="max-w-xl mx-auto px-6 py-20 relative min-h-screen font-light">
          <section className="flex items-center">
            {/* 新头像区域：正圆形，支持上传 */}
            <button
              className="relative flex items-center justify-center w-20 h-20 rounded-full overflow-hidden bg-white/60 dark:bg-neutral-800/60 backdrop-blur shadow-sm border-none p-0"
              type="button"
              title="Upload avatar"
              onClick={() => document.getElementById('avatar-upload')?.click()}
            >
              <div className="group w-full h-full">
                {avatarPreview || generalData.avatar ? (
                  <>
                    <img
                      alt="Avatar"
                      src={avatarPreview || generalData.avatar}
                      className="w-full h-full object-cover rounded-full"
                    />
                    <span className="absolute inset-0 w-full h-full flex items-center justify-center rounded-full bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 10V22" stroke="#6b7280" strokeWidth="3" strokeLinecap="round"/>
                        <path d="M10 16H22" stroke="#6b7280" strokeWidth="3" strokeLinecap="round"/>
                      </svg>
                    </span>
                  </>
                ) : (
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/70 dark:bg-neutral-700/70 shadow">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 7V17" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
                      <path d="M7 12H17" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </span>
                )}
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/gif,image/webp,image/bmp"
                  style={{ display: 'none' }}
                  onChange={handleAvatarUpload}
                />
              </div>
            </button>
            <div className="ml-4 flex flex-col justify-center h-20">
            <input
              className="mb-0.5 text-xl text-slate-900 dark:text-slate-100 bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full transition"
              value={generalData.name}
              onChange={(e) => handleGeneralChange("name", e.target.value)}
            />
            <input
              className="text-slate-600 dark:text-slate-300 text-sm bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full transition"
              value={generalData.jobTitle}
              onChange={(e) => handleGeneralChange("jobTitle", e.target.value)}
            />
            {generalData.website ? (
              <span className="text-sm text-slate-400 dark:text-slate-400">
                <input
                  className="bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full transition"
                  value={generalData.website}
                  onChange={(e) => handleGeneralChange("website", e.target.value)}
                />
              </span>
            ) : null}
          </div>
        </section>
        <section className="my-9 text-sm">
          <h3 className="mb-1 text-slate-900 dark:text-slate-100">About</h3>
          <div className="text-slate-600 dark:text-slate-300">
            <textarea
              className="w-full bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none transition"
              value={generalData.about}
              onChange={(e) => handleGeneralChange("about", e.target.value)}
              rows={3}
            />
          </div>
        </section>
        {contents.map((content, index) => (
          <Content
            {...content}
            key={index}
            onDeleteItem={handleDeleteItem}
            onAddItem={handleAddItem}
            onEditItem={handleEditItem}
          />
        ))}
        <section className="my-14 text-sm">
          <h3 className="mb-6 text-slate-900">Contact</h3>
          <div className="flex flex-col gap-6">
            {generalData.contacts.map((contact, index) => (
              <div className="flex items-center group" key={index}>
                <div className="mr-8 max-w-[100px] w-full text-slate-400 dark:text-slate-400">
                  <input
                    className="bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full transition"
                    value={contact.label}
                    onChange={(e) => handleContactChange(index, "label", e.target.value)}
                    placeholder="Type (e.g. Email/WeChat)"
                  />
                </div>
                <div className="flex flex-col flex-1 text-slate-900 dark:text-slate-100">
                  <input
                    className="bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full mb-1 transition"
                    value={contact.value}
                    onChange={(e) => handleContactChange(index, "value", e.target.value)}
                    placeholder="Value"
                  />
                  <input
                    className="bg-transparent border border-transparent hover:border-slate-300 hover:dark:border-slate-700 focus:border-blue-500 focus:bg-white focus:dark:bg-neutral-800 focus:rounded outline-none w-full transition"
                    value={contact.href}
                    onChange={(e) => handleContactChange(index, "href", e.target.value)}
                    placeholder="Link (e.g. mailto:xxx)"
                  />
                </div>
                <button
                  className="ml-2 w-9 h-9 flex items-center justify-center rounded-full bg-white/70 dark:bg-neutral-800/70 hover:bg-red-100 dark:hover:bg-red-900 shadow-sm hover:shadow-lg transition-transform duration-150 hover:scale-110 border-none"
                  onClick={() => handleDeleteContact(index)}
                  type="button"
                  title="Delete"
                >
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="10" fill="currentColor" className="text-white dark:text-neutral-800"/>
                    <path d="M8 8L14 14" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M14 8L8 14" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
            ))}
            <button
              className="mt-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/70 dark:bg-neutral-800/70 hover:bg-blue-100 dark:hover:bg-blue-900 shadow-sm hover:shadow-lg transition-transform duration-150 hover:scale-110 border-none"
              onClick={handleAddContact}
              type="button"
              title="Add"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11" cy="11" r="10" fill="currentColor" className="text-white dark:text-neutral-800"/>
                <path d="M11 7V15" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
                <path d="M7 11H15" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </section>
        <div className="px-6 absolute left-0 bottom-6 flex gap-3 items-center">
          <ThemeSwitch />
          <button
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/70 dark:bg-neutral-800/70 hover:bg-blue-100 dark:hover:bg-blue-900 shadow-sm hover:shadow-lg transition-transform duration-150 hover:scale-110 border-none"
            onClick={handleDownload}
            title="Download"
          >
            <span className="flex items-center justify-center w-[22px] h-[22px]">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11" cy="11" r="10" fill="currentColor" className="text-white dark:text-neutral-800"/>
                <path d="M11 6V14" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
                <path d="M8 11L11 14L14 11" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </span>
          </button>
        </div>
      </main>
    </>
  );
}