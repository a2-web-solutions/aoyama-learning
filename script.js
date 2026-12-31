// =======================================
// 1. BASIC SETTINGS
// =======================================

const $ = id => document.getElementById(id);

const STORAGE_KEY = "aoyama-learning-v2";

const DB_NAME = "AoyamaHomeworkDB";

const DB_STORE = "homework";

const MAX_FILE_SIZE = 20 * 1024 * 1024;

const now = new Date();

$("today").textContent = now.toLocaleDateString(
  "ja-JP",
  {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short"
  }
);


function dateKey(date = new Date()) {

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");

}


// =======================================
// 2. LONG TERM STUDY PLAN
// =======================================

const PLAN = {

  // 中学1年生

  "2027-01": [
    "中2 式の計算の仕上げ",
    "中1 データの分析・度数分布表",
    "ヒストグラム・相対度数",
    "データの分析・総合演習"
  ],

  "2027-02": [
    "連立方程式の基本",
    "加減法と代入法",
    "連立方程式の文章題",
    "連立方程式の総合演習"
  ],

  "2027-03": [
    "一次関数の基本",
    "傾きと切片・グラフ",
    "一次関数と方程式",
    "一次関数の応用問題"
  ],


  // 中学2年生

  "2027-04": [
    "平行線と角の性質",
    "三角形の合同条件",
    "合同を利用した証明",
    "合同の総合演習"
  ],

  "2027-05": [
    "二等辺三角形の性質",
    "直角三角形の合同条件",
    "平行四辺形の性質",
    "四角形の証明問題"
  ],

  "2027-06": [
    "図形の証明・基礎",
    "図形の証明・標準",
    "図形の証明・応用",
    "図形の確認テスト"
  ],

  "2027-07": [
    "確率の基本",
    "確率の応用問題",
    "四分位範囲と箱ひげ図",
    "中2数学の確認テスト"
  ],

  "2027-08": [
    "中2数学総復習",
    "展開の基本",
    "乗法公式",
    "因数分解"
  ],

  "2027-09": [
    "平方根の基本",
    "平方根の計算",
    "二次方程式・因数分解",
    "二次方程式・解の公式"
  ],

  "2027-10": [
    "二次方程式の応用",
    "関数 y=ax² の基本",
    "変化の割合・グラフ",
    "関数の応用問題"
  ],

  "2027-11": [
    "相似条件",
    "相似と証明",
    "平行線と線分の比",
    "相似比・面積比・体積比"
  ],

  "2027-12": [
    "円周角の定理",
    "円の性質と証明",
    "三平方の定理",
    "三平方の定理と平面図形"
  ],

  "2028-01": [
    "三平方の定理と空間図形",
    "三平方の定理の応用",
    "標本調査",
    "中学数学全範囲確認テスト"
  ],

  "2028-02": [
    "計算分野の総復習",
    "方程式の総復習",
    "関数の総復習",
    "文章題の総合演習"
  ],

  "2028-03": [
    "平面図形の総復習",
    "空間図形の総復習",
    "確率・データの総復習",
    "中学数学総合到達度テスト"
  ],


  // 中学3年生・高校受験対策

  "2028-04": [
    "高校入試レベル診断テスト",
    "正負の数・文字式・展開",
    "平方根・因数分解",
    "計算問題の得点力強化"
  ],

  "2028-05": [
    "一次方程式・連立方程式",
    "二次方程式の応用",
    "速さ・割合の文章題",
    "方程式の入試演習"
  ],

  "2028-06": [
    "比例・反比例の入試問題",
    "一次関数の応用",
    "関数 y=ax² の応用",
    "関数の複合問題"
  ],

  "2028-07": [
    "合同証明の入試問題",
    "相似証明の入試問題",
    "面積比・体積比",
    "平面図形総合問題"
  ],

  "2028-08": [
    "円周角の応用",
    "三平方の定理の応用",
    "空間図形の入試問題",
    "夏期総合実力テスト"
  ],

  "2028-09": [
    "確率の入試問題",
    "データ・標本調査",
    "規則性の問題",
    "複合型入試問題"
  ],

  "2028-10": [
    "高校入試過去問演習①",
    "過去問解説・弱点分析",
    "高校入試過去問演習②",
    "弱点単元の補強"
  ],

  "2028-11": [
    "高校入試過去問演習③",
    "関数の実戦演習",
    "図形の実戦演習",
    "総合模擬試験"
  ],

  "2028-12": [
    "志望校別対策①",
    "志望校別対策②",
    "難問・応用問題",
    "苦手分野の集中対策"
  ],

  "2029-01": [
    "時間制限付き過去問演習",
    "計算ミス分析と対策",
    "志望校別対策③",
    "直前模擬試験"
  ],

  "2029-02": [
    "高校入試直前対策",
    "頻出問題の最終確認",
    "苦手問題の最終演習",
    "入試本番形式の総合演習"
  ],

  "2029-03": [
    "入試日程に応じた最終対策",
    "中学数学総復習",
    "苦手分野の最終確認",
    "学習成果の振り返り"
  ]

};


// =======================================
// 3. CURRICULUM
// =======================================

const UNITS = {

  "中学1年生": [
    "整数の性質",
    "正負の数",
    "文字と式",
    "方程式",
    "比例と反比例",
    "平面図形",
    "立体図形",
    "データの分析"
  ],

  "中学2年生": [
    "式の計算",
    "連立方程式",
    "一次関数",
    "平行と合同",
    "三角形と四角形",
    "確率",
    "データの比較"
  ],

  "中学3年生": [
    "展開と因数分解",
    "平方根",
    "二次方程式",
    "関数 y=ax²",
    "図形の相似",
    "円の性質",
    "三平方の定理",
    "標本調査"
  ]

};


const months = Object.keys(PLAN);

const groups = Object.keys(UNITS);

const totalPlannedLessons = months.length * 4;

const todayMonth = dateKey().slice(0, 7);

const dashboardMonth = months.includes(todayMonth)
  ? todayMonth
  : todayMonth < months[0]
    ? months[0]
    : months[months.length - 1];

let selectedMonth = dashboardMonth;


// =======================================
// 4. INITIAL DATA
// =======================================

function createInitialData() {

  const data = {

    version: 1,

    units: {},

    lessons: {},

    grades: [],

    targetScore: null

  };


  groups.forEach((group, groupIndex) => {

    UNITS[group].forEach((unit, unitIndex) => {

      let status = "未学習";

      if (groupIndex === 0 && unitIndex < 7) {

        status = "修了";

      }

      if (groupIndex === 1 && unitIndex === 0) {

        status = "学習中";

      }

      data.units[`${groupIndex}-${unitIndex}`] = {

        status,

        understanding: 0

      };

    });

  });


  months.forEach(month => {

    data.lessons[month] = PLAN[month].map(topic => ({

      topic,

      date: "",

      homework: "",

      notes: "",

      understanding: 0,

      done: false

    }));

  });

  return data;

}


// =======================================
// 5. DATA VALIDATION
// =======================================

function validRating(value) {

  return Number.isInteger(value) &&
    value >= 0 &&
    value <= 5;

}


function validScore(value) {

  return Number.isFinite(value) &&
    value >= 0 &&
    value <= 100;

}


function validateData(source) {

  if (
    !source ||
    source.version !== 1 ||
    !source.units ||
    !source.lessons
  ) {

    throw new Error("データ形式が異なります");

  }

  const result = createInitialData();


  Object.keys(result.units).forEach(key => {

    const unit = source.units[key];

    if (!unit) return;

    if (
      ["未学習", "学習中", "修了"]
        .includes(unit.status)
    ) {

      result.units[key].status = unit.status;

    }

    if (validRating(unit.understanding)) {

      result.units[key].understanding =
        unit.understanding;

    }

  });


  months.forEach(month => {

    const records = source.lessons[month];

    if (!Array.isArray(records)) return;

    result.lessons[month].forEach((lesson, index) => {

      const record = records[index];

      if (!record) return;

      ["date", "topic", "homework", "notes"].forEach(
        key => {

          if (typeof record[key] === "string") {

            lesson[key] = record[key];

          }

        }
      );

      lesson.done = record.done === true;

      if (validRating(record.understanding)) {

        lesson.understanding =
          record.understanding;

      }

    });

  });


  if (Array.isArray(source.grades)) {

    result.grades = source.grades
      .filter(grade =>

        grade &&
        typeof grade.name === "string" &&
        typeof grade.date === "string" &&
        validScore(grade.score)

      )
      .map(grade => ({

        name: grade.name,

        date: grade.date,

        score: grade.score,

        average: validScore(grade.average)
          ? grade.average
          : null,

        comment: typeof grade.comment === "string"
          ? grade.comment
          : ""

      }));

  }


  if (validScore(source.targetScore)) {

    result.targetScore = source.targetScore;

  }

  return result;

}


// =======================================
// 6. LOCAL STORAGE
// =======================================

function loadData() {

  try {

    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {

      return validateData(JSON.parse(saved));

    }

  } catch(error) {

    $("saveStatus").textContent =
      "保存データの読み込みに失敗しました";

  }

  return createInitialData();

}

let state = loadData();


function saveData() {

  try {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );

    $("saveStatus").textContent =
      "保存済み " +
      new Date().toLocaleTimeString("ja-JP", {

        hour: "2-digit",

        minute: "2-digit"

      });

    return true;

  } catch(error) {

    $("saveStatus").textContent =
      "保存できませんでした。バックアップしてください。";

    return false;

  }

}


// =======================================
// 7. DOM HELPERS
// =======================================

function element(tag, className = "", text = "") {

  const node = document.createElement(tag);

  if (className) node.className = className;

  if (text !== "") node.textContent = text;

  return node;

}


function actionButton(text, className, action) {

  const button = element("button", className, text);

  button.type = "button";

  button.addEventListener("click", action);

  return button;

}


function field(label, control, fullWidth = false) {

  const wrapper = element(
    "label",
    fullWidth ? "field full-width" : "field"
  );

  wrapper.append(
    element("span", "", label),
    control
  );

  return wrapper;

}


function selectInput(options, selected) {

  const select = document.createElement("select");

  options.forEach(([value, label]) => {

    const option = document.createElement("option");

    option.value = value;

    option.textContent = label;

    select.appendChild(option);

  });

  select.value = selected;

  return select;

}


function ratingInput(value) {

  return selectInput(

    [
      [0, "未評価"],
      [1, "★☆☆☆☆"],
      [2, "★★☆☆☆"],
      [3, "★★★☆☆"],
      [4, "★★★★☆"],
      [5, "★★★★★"]
    ],

    value

  );

}


function emptyState(message) {

  return element("div", "empty-state", message);

}


// =======================================
// 8. DATE AND PROGRESS
// =======================================

function displayMonth(month) {

  const [year, number] = month.split("-");

  return `${year}年${Number(number)}月`;

}


function getStage(month) {

  if (month < "2027-04") {

    return "中学1年生";

  }

  if (month < "2028-04") {

    return "中学2年生";

  }

  return "中学3年生・高校受験対策";

}


$("studentGrade").textContent =
  getStage(dashboardMonth).split("・")[0];


function completedCount(month) {

  return state.lessons[month].filter(
    lesson => lesson.done
  ).length;

}


function progressFor(indexes) {

  let total = 0;

  let completed = 0;

  indexes.forEach(index => {

    UNITS[groups[index]].forEach((unit, unitIndex) => {

      total++;

      if (
        state.units[`${index}-${unitIndex}`].status
          === "修了"
      ) {

        completed++;

      }

    });

  });

  return {

    total,

    completed,

    percent: total
      ? Math.round(completed / total * 100)
      : 0

  };

}


// =======================================
// 9. INDEXED DB
// 宿題ファイル本体の保存
// =======================================

let dbPromise = null;


function openDatabase() {

  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {

    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {

      const db = request.result;

      if (!db.objectStoreNames.contains(DB_STORE)) {

        db.createObjectStore(DB_STORE, {

          keyPath: "id"

        });

      }

    };

    request.onsuccess = () => {

      resolve(request.result);

    };

    request.onerror = () => {

      reject(request.error);

    };

  }).catch(error => {

    dbPromise = null;

    throw error;

  });

  return dbPromise;

}


async function getHomeworkFiles() {

  const db = await openDatabase();

  return new Promise((resolve, reject) => {

    const transaction = db.transaction(
      DB_STORE,
      "readonly"
    );

    const request = transaction
      .objectStore(DB_STORE)
      .getAll();

    request.onsuccess = () => {

      resolve(request.result);

    };

    request.onerror = () => {

      reject(request.error);

    };

    transaction.onabort = () => {

      reject(transaction.error);

    };

  });

}


async function writeHomeworkFiles(records, replace = false) {

  const db = await openDatabase();

  return new Promise((resolve, reject) => {

    const transaction = db.transaction(
      DB_STORE,
      "readwrite"
    );

    const store = transaction.objectStore(DB_STORE);

    if (replace) store.clear();

    records.forEach(record => {

      store.put(record);

    });

    transaction.oncomplete = () => resolve();

    transaction.onerror = () => reject(transaction.error);

    transaction.onabort = () => reject(transaction.error);

  });

}


async function deleteHomeworkFile(id) {

  const db = await openDatabase();

  return new Promise((resolve, reject) => {

    const transaction = db.transaction(
      DB_STORE,
      "readwrite"
    );

    transaction.objectStore(DB_STORE).delete(id);

    transaction.oncomplete = () => resolve();

    transaction.onerror = () => reject(transaction.error);

    transaction.onabort = () => reject(transaction.error);

  });

}


// =======================================
// 10. HOMEWORK FILE MANAGEMENT
// =======================================

const fileTypes = {

  pdf: "application/pdf",

  png: "image/png",

  jpg: "image/jpeg",

  jpeg: "image/jpeg",

  webp: "image/webp"

};


function allowedFileType(filename) {

  const extension =
    filename.split(".").pop().toLowerCase();

  return fileTypes[extension] || null;

}


function formatSize(size) {

  if (size >= 1024 * 1024) {

    return `${(size / (1024 * 1024)).toFixed(1)} MB`;

  }

  return `${Math.ceil(size / 1024)} KB`;

}


function makeId() {

  if (typeof crypto.randomUUID === "function") {

    return crypto.randomUUID();

  }

  return Date.now().toString(36) +
    Math.random().toString(36).slice(2);

}


let homeworkCache = [];

let homeworkAvailable = true;


async function refreshHomework() {

  try {

    homeworkCache = await getHomeworkFiles();

    homeworkAvailable = true;

    homeworkCache.sort((a, b) =>

      b.date.localeCompare(a.date) ||
      b.createdAt - a.createdAt

    );

  } catch(error) {

    homeworkAvailable = false;

    console.error(error);

  }

  return homeworkAvailable;

}


// 教材単元の選択肢を生成

$("homeworkUnit").appendChild(
  new Option("総合・その他", "総合・その他")
);

groups.forEach(group => {

  const optgroup = document.createElement("optgroup");

  optgroup.label = group;

  UNITS[group].forEach(unit => {

    const value = `${group} / ${unit}`;

    optgroup.appendChild(
      new Option(unit, value)
    );

  });

  $("homeworkUnit").appendChild(optgroup);

});

$("homeworkDate").value = dateKey();


// =======================================
// 11. HOMEWORK UPLOAD
// =======================================

$("homeworkForm").addEventListener(

  "submit",

  async event => {

    event.preventDefault();

    const files = Array.from(
      $("homeworkFile").files
    );

    if (!files.length) return;

    const title = $("homeworkTitle").value.trim();

    const date = $("homeworkDate").value;

    const unit = $("homeworkUnit").value;

    const type = $("homeworkType").value;

    const note = $("homeworkNote").value;

    const done = $("homeworkDone").checked;


    for (const file of files) {

      const mime = allowedFileType(file.name);

      if (
        !mime ||
        (file.type &&
         file.type !== mime &&
         file.type !== "application/octet-stream")
      ) {

        alert(`対応していないファイルです：${file.name}`);

        return;

      }

      if (file.size > MAX_FILE_SIZE) {

        alert(`20MBを超えています：${file.name}`);

        return;

      }

    }


    const records = files.map(file => ({

      id: makeId(),

      title: title
        ? files.length === 1
          ? title
          : `${title} - ${file.name}`
        : file.name.replace(/\.[^.]+$/, ""),

      date,

      unit,

      type,

      note,

      done,

      filename: file.name,

      mime: allowedFileType(file.name),

      file: new Blob(
        [file],
        { type: allowedFileType(file.name) }
      ),

      createdAt: Date.now()

    }));


    $("uploadButton").disabled = true;

    $("uploadStatus").textContent = "保存中...";


    try {

      await writeHomeworkFiles(records);

      $("homeworkForm").reset();

      $("homeworkDate").value = dateKey();

      $("uploadStatus").textContent =
        `${records.length}件のファイルを保存しました。`;

      await refreshHomework();

      renderHomework();

      renderRecentHomework();

    } catch(error) {

      $("uploadStatus").textContent =
        "ファイルを保存できませんでした。保存容量などを確認してください。";

      console.error(error);

    } finally {

      $("uploadButton").disabled = false;

    }

  }

);


// =======================================
// 12. VIEW AND DOWNLOAD FILES
// =======================================

function downloadBlob(blob, filename) {

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = filename;

  document.body.appendChild(link);

  link.click();

  link.remove();

  setTimeout(() => {

    URL.revokeObjectURL(url);

  }, 60000);

}


function viewHomework(record) {

  const url = URL.createObjectURL(record.file);

  const link = document.createElement("a");

  link.href = url;

  link.target = "_blank";

  link.rel = "noopener noreferrer";

  document.body.appendChild(link);

  link.click();

  link.remove();

  setTimeout(() => {

    URL.revokeObjectURL(url);

  }, 600000);

}


// =======================================
// 13. HOMEWORK LIST
// =======================================

function renderHomework() {

  const root = $("homeworkList");

  root.replaceChildren();

  if (!homeworkAvailable) {

    root.appendChild(
      emptyState("教材データを読み込めませんでした。")
    );

    return;

  }


  const assignments = homeworkCache.filter(
    record => record.type === "宿題"
  );

  const completed = assignments.filter(
    record => record.done
  ).length;


  $("homeworkCount").textContent =
    `${homeworkCache.length}件`;

  $("homeworkRemaining").textContent =
    `${assignments.length - completed}件`;

  $("homeworkCompleted").textContent =
    `${completed}件`;


  const search = $("homeworkSearch")
    .value.trim().toLowerCase();

  const filter = $("homeworkFilter").value;


  const records = homeworkCache.filter(record => {

    const matchesSearch = [

      record.title,

      record.unit,

      record.filename,

      record.note

    ].join(" ").toLowerCase().includes(search);

    const matchesType =

      filter === "all" ||
      record.type === filter;

    return matchesSearch && matchesType;

  });


  if (!records.length) {

    root.appendChild(
      emptyState(
        homeworkCache.length
          ? "該当する教材がありません。"
          : "まだ宿題・教材が登録されていません。"
      )
    );

    return;

  }


  records.forEach(record => {

    const row = element("article", "homework-record");

    const header = element("div", "homework-header");

    const icon = element(
      "div",
      "document-icon",
      record.mime === "application/pdf"
        ? "PDF"
        : "IMG"
    );

    const info = element("div", "document-info");

    const tags = element("div", "document-tags");

    tags.append(

      element("span", "tag", record.unit),

      element("span", "tag", record.type)

    );


    info.append(

      element("h3", "", record.title),

      element("p", "", `${record.date} / ${record.filename}`),

      tags

    );


    header.append(

      icon,

      info,

      element(
        "span",
        "file-size",
        formatSize(record.file.size)
      )

    );


    const actions = element(
      "div",
      "document-actions"
    );


    if (record.type === "宿題") {

      const checkbox = document.createElement("input");

      checkbox.type = "checkbox";

      checkbox.checked = record.done;

      const label = element("label", "check-label");

      label.append(

        checkbox,

        document.createTextNode("宿題完了")

      );

      checkbox.addEventListener("change", async () => {

        const updated = {

          ...record,

          done: checkbox.checked

        };

        checkbox.disabled = true;

        try {

          await writeHomeworkFiles([updated]);

          await refreshHomework();

          renderHomework();

          renderRecentHomework();

        } catch(error) {

          checkbox.checked = record.done;

          checkbox.disabled = false;

          alert("進捗を保存できませんでした。");

        }

      });

      actions.appendChild(label);

    }


    actions.append(

      actionButton(
        "閲覧",
        "secondary-button",
        () => viewHomework(record)
      ),

      actionButton(
        "保存",
        "secondary-button",
        () => downloadBlob(
          record.file,
          record.filename
        )
      ),

      actionButton(
        "削除",
        "delete-button",
        async () => {

          if (!confirm(`${record.title}を削除しますか？`)) {

            return;

          }

          try {

            await deleteHomeworkFile(record.id);

            await refreshHomework();

            renderHomework();

            renderRecentHomework();

          } catch(error) {

            alert("削除できませんでした。");

          }

        }
      )

    );


    row.append(header, actions);


    if (record.note) {

      row.appendChild(
        element("div", "record-note", record.note)
      );

    }

    root.appendChild(row);

  });

}


$("homeworkSearch").addEventListener(
  "input",
  renderHomework
);

$("homeworkFilter").addEventListener(
  "change",
  renderHomework
);


// =======================================
// 14. RECENT HOMEWORK
// =======================================

function renderRecentHomework() {

  const root = $("recentHomework");

  root.replaceChildren();

  if (!homeworkAvailable) {

    root.appendChild(
      emptyState("教材データを読み込めませんでした。")
    );

    return;

  }

  if (!homeworkCache.length) {

    root.appendChild(
      emptyState("登録した宿題がここに表示されます。")
    );

    return;

  }


  const records = [...homeworkCache]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 4);


  records.forEach(record => {

    const row = element("div", "lesson-preview");

    row.append(

      element("span", "tag", record.type),

      element("span", "", record.title),

      actionButton(
        "閲覧",
        "secondary-button",
        () => viewHomework(record)
      )

    );

    root.appendChild(row);

  });

}


// =======================================
// 15. DASHBOARD
// =======================================

function renderDashboard() {

  $("monthlyCount").textContent =
    `${completedCount(dashboardMonth)} / 4`;

  $("dashboardMonthLabel").textContent =
    `${displayMonth(dashboardMonth)}の計画`;

  $("juniorProgress").textContent =
    `${progressFor([0, 1, 2]).percent}%`;

  const totalDone = months.reduce(
    (sum, month) => sum + completedCount(month),
    0
  );

  $("totalLessons").textContent =
    `${totalDone} / ${totalPlannedLessons}`;

  $("dashboardMonth").textContent =
    `${displayMonth(dashboardMonth)}の授業`;


  const lessons = $("dashboardLessons");

  lessons.replaceChildren();

  state.lessons[dashboardMonth].forEach((lesson, index) => {

    const row = element("div", "lesson-preview");

    row.append(

      element("span", "tag", `第${index + 1}回`),

      element("span", "", lesson.topic),

      element(
        "span",
        lesson.done ? "tag completed" : "tag",
        lesson.done ? "実施済み" : "予定"
      )

    );

    lessons.appendChild(row);

  });


  const overview = $("progressOverview");

  overview.replaceChildren();


  groups.forEach((group, index) => {

    const progress = progressFor([index]);

    const row = element("div", "progress-row");

    const heading = element("div", "progress-heading");

    heading.append(

      element("strong", "", group),

      element(
        "span",
        "",
        `${progress.completed}/${progress.total}単元・${progress.percent}%`
      )

    );

    const track = element("div", "progress-track");

    const fill = element("div", "progress-fill");

    fill.style.width = `${progress.percent}%`;

    track.appendChild(fill);

    row.append(heading, track);

    overview.appendChild(row);

  });


  renderGradeSummary();

  renderGradeChart("dashboardGradeChart");

  renderRecentHomework();

}


// =======================================
// 16. LONG TERM ROADMAP
// =======================================

function renderRoadmap() {

  const root = $("roadmapList");

  root.replaceChildren();

  let previousStage = "";

  let panel = null;


  months.forEach(month => {

    const stage = getStage(month);


    if (stage !== previousStage) {

      panel = element("div", "panel");

      const heading = element(
        "div",
        "section-heading"
      );

      heading.appendChild(
        element("h2", "", stage)
      );

      panel.appendChild(heading);

      root.appendChild(panel);

      previousStage = stage;

    }


    const button = element(
      "button",
      "roadmap-month"
    );

    button.type = "button";

    button.append(

      element("strong", "", displayMonth(month)),

      element(
        "p",
        "",
        state.lessons[month]
          .map(lesson => lesson.topic)
          .join(" / ")
      ),

      element(
        "small",
        "",
        `${completedCount(month)}/4回`
      )

    );

    button.addEventListener("click", () => {

      selectedMonth = month;

      showPage("monthly");

    });

    panel.appendChild(button);

  });

}


// =======================================
// 17. MONTHLY PLAN
// =======================================

months.forEach(month => {

  $("monthSelect").appendChild(
    new Option(displayMonth(month), month)
  );

});


function updateMonthlyProgress() {

  const done = completedCount(selectedMonth);

  $("monthCompletion").textContent =
    `${done} / 4回を実施済み`;

  $("monthlyBar").style.width =
    `${done / 4 * 100}%`;

}


function renderMonthly() {

  $("monthSelect").value = selectedMonth;

  $("monthTitle").textContent =
    displayMonth(selectedMonth);

  $("monthStage").textContent =
    getStage(selectedMonth);


  const index = months.indexOf(selectedMonth);

  $("prevMonth").disabled = index === 0;

  $("nextMonth").disabled =
    index === months.length - 1;


  const root = $("lessonList");

  root.replaceChildren();


  state.lessons[selectedMonth].forEach((lesson, index) => {

    const card = element("article", "lesson-card");

    card.classList.toggle("completed", lesson.done);


    const header = element(
      "div",
      "lesson-card-header"
    );

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.checked = lesson.done;


    const checkLabel = element("label", "check-label");

    checkLabel.append(

      checkbox,

      document.createTextNode("実施済み")

    );


    header.append(

      element("h3", "", `第${index + 1}回の授業`),

      checkLabel

    );


    checkbox.addEventListener("change", () => {

      lesson.done = checkbox.checked;

      card.classList.toggle("completed", lesson.done);

      updateMonthlyProgress();

      saveData();

    });


    const fields = element("div", "form-grid");


    const topic = document.createElement("input");

    topic.type = "text";

    topic.value = lesson.topic;

    topic.addEventListener("input", () => {

      lesson.topic = topic.value;

      saveData();

    });


    const date = document.createElement("input");

    date.type = "date";

    date.value = lesson.date;

    date.addEventListener("change", () => {

      lesson.date = date.value;

      saveData();

    });


    const rating = ratingInput(lesson.understanding);

    rating.addEventListener("change", () => {

      lesson.understanding = Number(rating.value);

      saveData();

    });


    const homework = document.createElement("textarea");

    homework.value = lesson.homework;

    homework.placeholder = "宿題の内容を入力";

    homework.addEventListener("input", () => {

      lesson.homework = homework.value;

      saveData();

    });


    const notes = document.createElement("textarea");

    notes.value = lesson.notes;

    notes.placeholder = "授業内容・理解度・次回への課題";

    notes.addEventListener("input", () => {

      lesson.notes = notes.value;

      saveData();

    });


    fields.append(

      field("指導内容", topic, true),

      field("授業日", date),

      field("理解度", rating),

      field("宿題", homework, true),

      field("指導記録", notes, true)

    );


    const archiveButton = actionButton(

      "この授業の宿題ファイルを登録",

      "secondary-button submit-button",

      () => {

        $("homeworkTitle").value = lesson.topic;

        $("homeworkDate").value =
          lesson.date || `${selectedMonth}-01`;

        $("homeworkType").value = "宿題";

        showPage("homework");

      }

    );


    card.append(
      header,
      fields,
      archiveButton
    );

    root.appendChild(card);

  });

  updateMonthlyProgress();

}


$("monthSelect").addEventListener("change", event => {

  selectedMonth = event.target.value;

  renderMonthly();

});


$("prevMonth").addEventListener("click", () => {

  const index = months.indexOf(selectedMonth);

  if (index > 0) {

    selectedMonth = months[index - 1];

    renderMonthly();

  }

});


$("nextMonth").addEventListener("click", () => {

  const index = months.indexOf(selectedMonth);

  if (index < months.length - 1) {

    selectedMonth = months[index + 1];

    renderMonthly();

  }

});


// =======================================
// 18. PRINT MONTHLY REPORT
// =======================================

$("printButton").addEventListener("click", () => {

  const sheet = $("printSheet");

  sheet.replaceChildren();

  sheet.append(

    element("h1", "", "青山数学学習サポート"),

    element(
      "h2",
      "",
      `${displayMonth(selectedMonth)} 月間学習計画書`
    ),

    element("p", "", "生徒 No.001"),

    element("p", "", getStage(selectedMonth))

  );


  state.lessons[selectedMonth].forEach((lesson, index) => {

    const record = element("div", "print-record");

    record.append(

      element("h3", "", `第${index + 1}回`),

      element("p", "", `授業日：${lesson.date || "未定"}`),

      element("p", "", `指導内容：${lesson.topic}`),

      element(
        "p",
        "",
        `理解度：${lesson.understanding || "未評価"}`
      ),

      element("p", "", `宿題：${lesson.homework || "未設定"}`),

      element("p", "", `指導記録：${lesson.notes || "未記入"}`),

      element(
        "p",
        "",
        `実施状況：${lesson.done ? "実施済み" : "予定"}`
      )

    );

    sheet.appendChild(record);

  });

  window.print();

});


// =======================================
// 19. CURRICULUM PROGRESS
// =======================================

function renderCurriculum() {

  const root = $("curriculumList");

  root.replaceChildren();


  groups.forEach((group, groupIndex) => {

    const panel = element("div", "panel");

    const progress = progressFor([groupIndex]);

    const heading = element(
      "div",
      "section-heading"
    );

    const count = element(
      "span",
      "tag",
      `${progress.completed}/${progress.total} 修了`
    );

    heading.append(

      element("h2", "", group),

      count

    );

    panel.appendChild(heading);


    const labels = element(
      "div",
      "unit-row unit-header"
    );

    labels.append(

      element("span", "", "単元"),

      element("span", "", "学習状況"),

      element("span", "", "理解度")

    );

    panel.appendChild(labels);


    UNITS[group].forEach((unit, unitIndex) => {

      const key = `${groupIndex}-${unitIndex}`;

      const data = state.units[key];

      const row = element("div", "unit-row");

      row.classList.toggle(
        "is-complete",
        data.status === "修了"
      );


      const status = selectInput(

        [
          ["未学習", "未学習"],
          ["学習中", "学習中"],
          ["修了", "修了"]
        ],

        data.status

      );

      status.setAttribute(
        "aria-label",
        `${unit}の学習状況`
      );


      const understanding = ratingInput(data.understanding);

      understanding.setAttribute(
        "aria-label",
        `${unit}の理解度`
      );


      status.addEventListener("change", () => {

        data.status = status.value;

        row.classList.toggle(
          "is-complete",
          data.status === "修了"
        );

        const current = progressFor([groupIndex]);

        count.textContent =
          `${current.completed}/${current.total} 修了`;

        saveData();

      });


      understanding.addEventListener("change", () => {

        data.understanding =
          Number(understanding.value);

        saveData();

      });


      row.append(

        element("strong", "", unit),

        status,

        understanding

      );

      panel.appendChild(row);

    });

    root.appendChild(panel);

  });

}


// =======================================
// 20. GRADE SUMMARY
// =======================================

function sortedGrades() {

  return state.grades

    .map((grade, index) => ({

      ...grade,

      index

    }))

    .sort((a, b) =>

      a.date.localeCompare(b.date) ||
      a.index - b.index

    );

}


function renderGradeSummary() {

  const grades = sortedGrades();

  const latest = grades[grades.length - 1];

  const previous = grades[grades.length - 2];

  const difference = latest && previous

    ? latest.score - previous.score

    : null;


  const differenceText = difference === null

    ? "―"

    : `${difference > 0 ? "+" : ""}${difference}点`;


  $("latestScore").textContent =
    latest ? `${latest.score}点` : "―";

  $("scoreDifference").textContent =
    difference === null
      ? "比較データなし"
      : `前回比 ${differenceText}`;

  $("gradeLatest").textContent =
    latest ? `${latest.score}点` : "―";

  $("gradeChange").textContent =
    differenceText;


  $("gradeChange").classList.toggle(
    "score-positive",
    difference !== null && difference > 0
  );

  $("gradeChange").classList.toggle(
    "score-negative",
    difference !== null && difference < 0
  );


  const average = grades.length

    ? grades.reduce(
        (sum, grade) => sum + grade.score,
        0
      ) / grades.length

    : null;


  $("gradeAverage").textContent =
    average === null
      ? "―"
      : `${average.toFixed(1)}点`;


  $("gradeBest").textContent =
    grades.length
      ? `${Math.max(...grades.map(g => g.score))}点`
      : "―";

}


// =======================================
// 21. GRADE GRAPH
// =======================================

function svgElement(tag, attributes = {}, text = "") {

  const node = document.createElementNS(
    "http://www.w3.org/2000/svg",
    tag
  );

  Object.entries(attributes).forEach(([key, value]) => {

    node.setAttribute(key, value);

  });

  node.textContent = text;

  return node;

}


function renderGradeChart(containerId) {

  const container = $(containerId);

  container.replaceChildren();

  const grades = sortedGrades();


  if (!grades.length) {

    container.appendChild(
      emptyState(
        "テスト結果を登録すると成績グラフが表示されます。"
      )
    );

    return;

  }


  const width = Math.max(
    600,
    grades.length * 115 + 90
  );

  const height = 330;

  const left = 45;

  const right = 25;

  const top = 25;

  const bottom = 240;

  const chartWidth = width - left - right;

  const chartHeight = bottom - top;


  const svg = svgElement("svg", {

    viewBox: `0 0 ${width} ${height}`,

    role: "img",

    "aria-label": "数学の得点推移"

  });

  svg.style.minWidth =
    `${Math.max(360, grades.length * 90)}px`;


  const x = index => {

    if (grades.length === 1) {

      return left + chartWidth / 2;

    }

    return left + 15 +
      index * (chartWidth - 30) /
      (grades.length - 1);

  };


  const y = score =>

    bottom - score / 100 * chartHeight;


  // 補助線

  for (let score = 0; score <= 100; score += 20) {

    svg.append(

      svgElement("line", {

        x1: left,

        x2: width - right,

        y1: y(score),

        y2: y(score),

        stroke: "#e1e8f0"

      }),

      svgElement("text", {

        x: left - 10,

        y: y(score) + 4,

        fill: "#74859a",

        "text-anchor": "end",

        "font-size": 11

      }, String(score))

    );

  }


  // 目標点

  if (state.targetScore !== null) {

    svg.appendChild(
      svgElement("line", {

        x1: left,

        x2: width - right,

        y1: y(state.targetScore),

        y2: y(state.targetScore),

        stroke: "#df9c38",

        "stroke-width": 2,

        "stroke-dasharray": "7 5"

      })
    );

  }


  // 学校の平均点

  let segment = [];

  function drawAverage() {

    if (segment.length >= 2) {

      svg.appendChild(
        svgElement("polyline", {

          points: segment.join(" "),

          fill: "none",

          stroke: "#a3afbd",

          "stroke-width": 2.5,

          "stroke-dasharray": "5 4"

        })
      );

    }

    segment = [];

  }


  grades.forEach((grade, index) => {

    if (grade.average !== null) {

      segment.push(
        `${x(index)},${y(grade.average)}`
      );

    } else {

      drawAverage();

    }

  });

  drawAverage();


  // 本人の得点

  const points = grades.map(
    (grade, index) =>

      `${x(index)},${y(grade.score)}`

  );

  svg.appendChild(
    svgElement("polyline", {

      points: points.join(" "),

      fill: "none",

      stroke: "#2864bd",

      "stroke-width": 3.5,

      "stroke-linejoin": "round"

    })
  );


  grades.forEach((grade, index) => {

    if (grade.average !== null) {

      svg.appendChild(
        svgElement("circle", {

          cx: x(index),

          cy: y(grade.average),

          r: 4,

          fill: "#a3afbd"

        })
      );

    }


    const circle = svgElement("circle", {

      cx: x(index),

      cy: y(grade.score),

      r: 6,

      fill: "#2864bd",

      stroke: "#fff",

      "stroke-width": 2

    });

    circle.appendChild(
      svgElement(
        "title",
        {},
        `${grade.name}：${grade.score}点`
      )
    );


    svg.append(

      circle,

      svgElement("text", {

        x: x(index),

        y: y(grade.score) - 12,

        "text-anchor": "middle",

        "font-size": 13,

        "font-weight": "bold",

        fill: "#2864bd"

      }, `${grade.score}点`),

      svgElement("text", {

        x: x(index),

        y: bottom + 24 + (index % 2) * 17,

        "text-anchor": "middle",

        "font-size": 11,

        fill: "#60748f"

      }, grade.name.length > 9
        ? grade.name.slice(0, 9) + "…"
        : grade.name
      ),

      svgElement("text", {

        x: x(index),

        y: bottom + 70,

        "text-anchor": "middle",

        "font-size": 10,

        fill: "#74859a"

      }, grade.date.replaceAll("-", "/"))

    );

  });


  container.appendChild(svg);


  const legend = element("div", "grade-legend");


  const values = [

    ["#2864bd", "本人の得点"],

    ["#a3afbd", "学校平均点"]

  ];


  if (state.targetScore !== null) {

    values.push([

      "#df9c38",

      `目標 ${state.targetScore}点`

    ]);

  }


  values.forEach(([color, label]) => {

    const item = element("div", "legend-item");

    const dot = element("span", "legend-dot");

    dot.style.background = color;

    item.append(

      dot,

      element("span", "", label)

    );

    legend.appendChild(item);

  });


  container.appendChild(legend);

}


// =======================================
// 22. GRADE HISTORY
// =======================================

function renderGradeHistory() {

  const root = $("gradeHistory");

  root.replaceChildren();

  const grades = sortedGrades().reverse();


  if (!grades.length) {

    root.appendChild(
      emptyState("まだ成績が登録されていません。")
    );

    return;

  }


  grades.forEach(grade => {

    const row = element("article", "grade-record");

    const header = element(
      "div",
      "grade-record-header"
    );


    const score = element(
      "div",
      "grade-record-score"
    );

    score.append(

      element("strong", "", String(grade.score)),

      element("small", "", "/ 100点")

    );


    const info = element(
      "div",
      "grade-record-info"
    );

    info.append(

      element("h3", "", grade.name),

      element("p", "", grade.date)

    );


    if (grade.average !== null) {

      info.appendChild(
        element(
          "p",
          "",
          `学校平均：${grade.average}点`
        )
      );

    }


    const remove = actionButton(

      "削除",

      "delete-button",

      () => {

        if (!confirm("この成績を削除しますか？")) {

          return;

        }

        state.grades.splice(grade.index, 1);

        saveData();

        renderGrades();

      }

    );


    header.append(
      score,
      info,
      remove
    );

    row.appendChild(header);


    if (grade.comment) {

      row.appendChild(
        element(
          "div",
          "record-note",
          grade.comment
        )
      );

    }

    root.appendChild(row);

  });

}


// =======================================
// 23. ADD GRADE
// =======================================

$("testDate").value = dateKey();


$("gradeForm").addEventListener("submit", event => {

  event.preventDefault();

  const name = $("testName").value.trim();

  const date = $("testDate").value;

  const scoreValue = $("testScore").value;

  const averageValue = $("testAverage").value;


  const score = Number(scoreValue);

  const average =
    averageValue === ""
      ? null
      : Number(averageValue);


  if (
    !name ||
    !date ||
    scoreValue === "" ||
    !validScore(score)
  ) {

    alert("テスト名・日付・得点を確認してください。");

    return;

  }


  if (
    average !== null &&
    !validScore(average)
  ) {

    alert("平均点は0〜100点で入力してください。");

    return;

  }


  state.grades.push({

    name,

    date,

    score,

    average,

    comment: $("testComment").value

  });


  saveData();

  $("gradeForm").reset();

  $("testDate").value = dateKey();

  renderGrades();

});


$("targetScore").addEventListener("change", event => {

  const value = event.target.value;

  if (value === "") {

    state.targetScore = null;

  } else if (validScore(Number(value))) {

    state.targetScore = Number(value);

  } else {

    alert("目標点数は0〜100点で設定してください。");

    event.target.value =
      state.targetScore ?? "";

    return;

  }

  saveData();

  renderGradeChart("gradeChart");

});


function renderGrades() {

  $("targetScore").value =
    state.targetScore ?? "";

  renderGradeSummary();

  renderGradeChart("gradeChart");

  renderGradeHistory();

}


// =======================================
// 24. MOBILE MENU
// =======================================

const mobileScreen = window.matchMedia(
  "(max-width: 768px)"
);

let scrollPosition = 0;


function syncSidebar() {

  $("sidebar").inert =

    mobileScreen.matches &&
    !$("sidebar").classList.contains("open");

}


function openMenu() {

  if (!mobileScreen.matches) return;

  scrollPosition = window.scrollY;

  $("sidebar").classList.add("open");

  $("overlay").hidden = false;

  $("menuButton").setAttribute(
    "aria-expanded",
    "true"
  );

  document.body.style.position = "fixed";

  document.body.style.top =
    `-${scrollPosition}px`;

  document.body.style.width = "100%";

  syncSidebar();

}


function closeMenu() {

  const wasOpen =
    $("sidebar").classList.contains("open");

  $("sidebar").classList.remove("open");

  $("overlay").hidden = true;

  $("menuButton").setAttribute(
    "aria-expanded",
    "false"
  );


  if (wasOpen) {

    document.body.style.position = "";

    document.body.style.top = "";

    document.body.style.width = "";

    window.scrollTo(0, scrollPosition);

  }

  syncSidebar();

}


$("menuButton").addEventListener("click", () => {

  if ($("sidebar").classList.contains("open")) {

    closeMenu();

  } else {

    openMenu();

  }

});


$("overlay").addEventListener("click", closeMenu);

mobileScreen.addEventListener("change", closeMenu);

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeMenu();

  }

});

syncSidebar();


// =======================================
// 25. PAGE NAVIGATION
// =======================================

const navButtons = document.querySelectorAll(
  ".nav-button"
);


function showPage(pageId) {

  document.querySelectorAll(".page").forEach(page => {

    page.classList.toggle(
      "active",
      page.id === pageId
    );

  });


  navButtons.forEach(button => {

    button.classList.toggle(
      "active",
      button.dataset.page === pageId
    );

  });


  if (pageId === "dashboard") {

    renderDashboard();

  }

  if (pageId === "roadmap") {

    renderRoadmap();

  }

  if (pageId === "monthly") {

    renderMonthly();

  }

  if (pageId === "curriculum") {

    renderCurriculum();

  }

  if (pageId === "grades") {

    renderGrades();

  }

  if (pageId === "homework") {

    renderHomework();

    refreshHomework().then(() => {

      renderHomework();

    });

  }


  closeMenu();

  window.scrollTo(0, 0);

}


navButtons.forEach(button => {

  button.addEventListener("click", () => {

    showPage(button.dataset.page);

  });

});


document.querySelectorAll("[data-open]").forEach(button => {

  button.addEventListener("click", () => {

    if (button.dataset.open === "monthly") {

      selectedMonth = dashboardMonth;

    }

    showPage(button.dataset.open);

  });

});


// =======================================
// 26. FILE BACKUP
// =======================================

function blobToDataURL(blob) {

  return new Promise((resolve, reject) => {

    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);

    reader.onerror = () => reject(reader.error);

    reader.readAsDataURL(blob);

  });

}


function decodeBackupFile(record) {

  if (
    !record ||
    typeof record.filename !== "string" ||
    typeof record.data !== "string"
  ) {

    throw new Error("教材ファイルの形式が不正です");

  }

  const mime = allowedFileType(record.filename);

  if (!mime) {

    throw new Error("非対応ファイル形式です");

  }

  const prefix = `data:${mime};base64,`;

  if (!record.data.startsWith(prefix)) {

    throw new Error("ファイル形式が一致しません");

  }

  const base64 = record.data.slice(prefix.length);

  if (base64.length > Math.ceil(MAX_FILE_SIZE / 3) * 4) {

    throw new Error("ファイルサイズが大きすぎます");

  }


  const binary = atob(base64);

  if (binary.length > MAX_FILE_SIZE) {

    throw new Error("ファイルサイズが大きすぎます");

  }

  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {

    bytes[i] = binary.charCodeAt(i);

  }


  return {

    id: makeId(),

    title: String(record.title || record.filename),

    date: String(record.date || dateKey()),

    unit: String(record.unit || "総合・その他"),

    type: String(record.type || "宿題"),

    note: String(record.note || ""),

    done: record.done === true,

    filename: record.filename,

    mime,

    file: new Blob([bytes], { type: mime }),

    createdAt: Number.isFinite(record.createdAt)
      ? record.createdAt
      : Date.now()

  };

}


// =======================================
// 27. EXPORT ALL DATA
// =======================================

$("exportButton").addEventListener("click", async () => {

  $("exportButton").disabled = true;

  $("backupStatus").textContent =
    "バックアップを作成しています...";


  try {

    const files = await getHomeworkFiles();

    const homeworkFiles = [];

    for (const record of files) {

      const { file, ...metadata } = record;

      homeworkFiles.push({

        ...metadata,

        data: await blobToDataURL(file)

      });

    }


    const backup = {

      ...state,

      homeworkFiles

    };


    const blob = new Blob(

      [JSON.stringify(backup)],

      { type: "application/json" }

    );


    downloadBlob(
      blob,
      `aoyama-learning-backup-${dateKey()}.json`
    );


    $("backupStatus").textContent =
      `バックアップ作成完了（教材${files.length}件を含む）`;

  } catch(error) {

    $("backupStatus").textContent =
      "バックアップの作成に失敗しました。";

    console.error(error);

  } finally {

    $("exportButton").disabled = false;

  }

});


// =======================================
// 28. IMPORT BACKUP
// =======================================

$("importFile").addEventListener("change", async event => {

  const file = event.target.files[0];

  if (!file) return;


  try {

    const backup = JSON.parse(await file.text());

    const imported = validateData(backup);

    const containsFiles = Object.prototype
      .hasOwnProperty.call(backup, "homeworkFiles");


    if (
      containsFiles &&
      !Array.isArray(backup.homeworkFiles)
    ) {

      throw new Error("教材データが不正です");

    }


    const files = containsFiles

      ? backup.homeworkFiles.map(decodeBackupFile)

      : [];


    const message = containsFiles

      ? "現在の学習記録と教材をバックアップで上書きしますか？"

      : "学習記録を上書きしますか？既存教材は保持されます。";


    if (!confirm(message)) return;


    $("backupStatus").textContent = "復元中...";


    if (containsFiles) {

      await writeHomeworkFiles(files, true);

    }


    state = imported;

    const saved = saveData();

    await refreshHomework();

    if (!saved) {

      throw new Error("学習記録の保存に失敗しました");

    }

    $("backupStatus").textContent =
      "バックアップを復元しました。";

    showPage("dashboard");

  } catch(error) {

    $("backupStatus").textContent =
      "復元に失敗しました。データの状態を確認してください。";

    console.error(error);

  } finally {

    event.target.value = "";

  }

});


// =======================================
// 29. RESET ALL DATA
// =======================================

$("resetButton").addEventListener("click", async () => {

  if (!confirm("すべての学習記録と教材を削除しますか？")) {

    return;

  }

  if (!confirm("削除すると元に戻せません。本当によろしいですか？")) {

    return;

  }


  try {

    await writeHomeworkFiles([], true);

    state = createInitialData();

    saveData();

    await refreshHomework();

    showPage("dashboard");

  } catch(error) {

    alert("データの初期化に失敗しました。");

  }

});


// =======================================
// 30. INITIALIZE
// =======================================

renderDashboard();

refreshHomework().then(() => {

  renderRecentHomework();

  renderHomework();

});