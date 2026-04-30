## 📖 About ALINE
**ALINE** is a web-based material verification platform specifically designed to automate the *incoming goods inspection* process in the pharmaceutical industry. This system serves as a *digital quality gatekeeper* operating at the most critical point in the pharmaceutical supply chain—the very moment raw materials arrive at the warehouse and before an acceptance decision is made.

By integrating **AI-powered OCR (Azure AI Document Intelligence)** and *rule-based validation logic*, ALINE can be easily accessed via a browser on tablets or smartphones without the need for specialised hardware installation.

## ✨ Key Features
- **🤖 AI-Powered OCR**: Automatically extracts data from Certificates of Analysis (CoA) and shipping labels.
- **🛡️ Smart Quality Gatekeeper**: Utilises the *Confidence Score* from Azure AI to automatically reject blurry or unclear scanned images.
- **⚖️ Rule-Based Validation Logic**: Strictly matches AI extraction results against *Purchase Order* (PO) parameters and database quality standards.
- **📱 Hardware-Agnostic**: A responsive web interface optimised for use on tablets by *Quality Control* (QC) staff in the field.
- **📊 Real-time Decision**: Provides instant *Accept/Reject* decisions based on validated data.

## 🛠️ Tech Stack
The system is built using a modern, lightweight yet robust architecture to process dynamically structured documents:
- **Frontend**: HTML/CSS/JS (Mobile-Optimised Web App)
- **Backend**: Node.js & Express.js
- **Database**: MongoDB (Ideal for storing varied CoA document structures)
- **AI / Engine**: Azure AI Document Intelligence (Computer Vision & Text Extraction)

## 🔄 Verification Workflow
1. **Upload & Scan**: QC staff in the warehouse take photos of material labels or CoAs using a tablet.
2. **Pre-Validation (Clarity Check)**: The system checks image quality (avoiding glare/blur). If the *confidence score* is low, the system immediately requests a rescan.
3. **Data Extraction**: The AI extracts *Key-Value Pairs* (Batch No., Expiry Date, Material Name, etc.).
4. **Logic Auditing**: The Node.js backend compares the CoA data against material specifications in MongoDB.
5. **Final Verdict**: 
   - ✅ **Match**: The system logs the entry and authorises the material for storage.
   - ❌ **Mismatch**: A material quarantine warning is triggered.


# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

While this project uses Vue.js, Vite supports many popular JS frameworks. [See all the supported frameworks](https://vitejs.dev/guide/#scaffolding-your-first-vite-project).

## Deploy Your Own

Deploy your own Vite project with Vercel.

[![Deploy with Vercel](https://vercel.com/button)]([https://vercel.com/new/clone?repository-url=https://github.com/vercel/examples/tree/main/framework-boilerplates/vite&template=vite](https://vercel.com/new/clone?demo-description=Vite%2FVue.js%20site%20that%20can%20be%20deployed%20to%20Vercel&demo-image=%2F%2Fimages.ctfassets.net%2Fe5382hct74si%2F2T4BUF3mEBKPJF3jcjU6nS%2F0d4a02e7c48091d13814a4ab513e8734%2FScreen_Shot_2022-04-13_at_10.05.56_PM.png&demo-title=Vite%20-%20Vue&demo-url=https%3A%2F%2Fvite-vue-template.vercel.app%2F&from=templates&project-name=Vite%20-%20Vue&repository-name=vite-vue&repository-url=https%3A%2F%2Fgithub.com%2Fvercel%2Fvercel%2Ftree%2Fmain%2Fexamples%2Fvite&skippable-integrations=1))

_Live Example: https://vite-vue-template.vercel.app_

### Deploying From Your Terminal

You can deploy your new Vite project with a single command from your terminal using [Vercel CLI](https://vercel.com/download):

```shell
$ vercel
```
