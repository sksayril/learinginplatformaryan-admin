# ExamPrep Public GET API Documentation

All `GET` endpoints below are **public (no authentication required)** and return JSON directly from MongoDB.

---

## 1. Main Categories
- **Endpoint:** `GET /api/superadmin/categories`
- **Description:** Fetches all main exam categories (`name`, `subtitle`, `logoUrl`, `status`).

```json
{
  "categories": [
    {
      "id": "675a...",
      "name": "SSC",
      "subtitle": "Staff Selection Commission",
      "logoUrl": "https://streaming-bucket-123.s3.us-east-1.amazonaws.com/categories/...",
      "status": "Active"
    }
  ]
}
```

---

## 2. Sub Categories (Under Main Categories)
- **Endpoint:** `GET /api/superadmin/subcategories`
- **Description:** Fetches all sub-categories with `parentCategoryId` and `parentCategoryName`.

```json
{
  "subCategories": [
    {
      "id": "675b...",
      "name": "CGL",
      "parentCategoryId": "675a...",
      "parentCategoryName": "SSC",
      "logoUrl": "https://streaming-bucket-123.s3.us-east-1.amazonaws.com/subcategories/...",
      "status": "Active"
    }
  ]
}
```

---

## 3. PDFs & Study Notes (Under Categories / Sub Categories)
- **Endpoint:** `GET /api/superadmin/pdfs`
- **Description:** Fetches all uploaded PDFs and Study Materials with `fileUrl` (AWS S3 link), `exam`, `post`, `type` (`Free` / `Premium`), `showInPyq`, and `showInStudy`.

```json
{
  "pdfs": [
    {
      "id": "675c...",
      "title": "SSC CGL 2024 Shift-1 Question Paper",
      "exam": "SSC",
      "post": "CGL",
      "year": "2024",
      "shift": "Shift-1",
      "type": "Premium",
      "size": "2.40 MB",
      "fileName": "SSC_CGL_2024_Shift1.pdf",
      "fileUrl": "https://streaming-bucket-123.s3.us-east-1.amazonaws.com/pdfs/...",
      "status": "Active",
      "showInPyq": true,
      "showInStudy": false,
      "tags": ["SSC", "CGL", "2024"]
    }
  ]
}
```

---

## 4. PYQ Questions
- **Endpoint:** `GET /api/superadmin/pyq`
- **Description:** Fetches all Previous Year Questions (bilingual English & Hindi) with options `A–D`, `correctAnswer`, `marks`, `negMarks`, and `explanationEn` / `explanationHi`.

```json
{
  "pyqs": [
    {
      "id": "675d...",
      "questionEn": "What is the capital of Madhya Pradesh?",
      "questionHi": "मध्य प्रदेश की राजधानी क्या है?",
      "exam": "SSC",
      "post": "CGL",
      "year": "2024",
      "shift": "Shift-1",
      "optionsEn": ["Bhopal", "Indore", "Gwalior", "Jabalpur"],
      "optionsHi": ["भोपाल", "इंदौर", "ग्वालियर", "जबलपुर"],
      "correctAnswer": "A",
      "marks": 1,
      "negMarks": "-0.25",
      "explanationEn": "Bhopal is the capital of Madhya Pradesh.",
      "explanationHi": "भोपाल मध्य प्रदेश की राजधानी है।",
      "status": "Active"
    }
  ]
}
```

---

## 5. Mock Tests (List & Single Test with Questions)
- **All Mock Tests:** `GET /api/superadmin/mock-tests`
- **Single Mock Test:** `GET /api/superadmin/mock-tests?id=<MOCK_TEST_ID>`
- **Description:** Fetches all mock tests or a single mock test with its full `questions` array.

```json
{
  "tests": [
    {
      "id": "675e...",
      "name": "SSC CGL 2024 - Tier I (Mock Test 01)",
      "category": "SSC",
      "subCategory": "CGL",
      "year": "2024",
      "totalQuestions": 100,
      "totalMarks": 100,
      "duration": "60 Minutes",
      "isFreeTest": false,
      "status": "Published",
      "questions": []
    }
  ]
}
```

---

## 6. Subscription Plans
- **Endpoint:** `GET /api/superadmin/subscription/plans`
- **Description:** Fetches all subscription plans sorted by `price`.

```json
{
  "plans": [
    {
      "id": "675f...",
      "name": "1 Month Plan",
      "duration": "1 Month",
      "price": 99,
      "features": ["All Mock Tests", "All PYQ Questions", "Premium PDF Access"],
      "accessMockTests": true,
      "accessPyq": true,
      "accessPdf": true,
      "adFree": false,
      "ads": false,
      "status": "Active"
    }
  ]
}
```

---

## 7. Notifications & Announcements
- **Endpoint:** `GET /api/superadmin/notifications`
- **Description:** Fetches all push notifications and announcements.
