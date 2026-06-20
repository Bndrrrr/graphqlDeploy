// const GRAPHQL_URL = "https://learn.reboot01.com/api/graphql-engine/v1/graphql";

// async function graphqlQuery(query) {
//   const token = localStorage.getItem("jwt");

//   const response = await fetch(GRAPHQL_URL, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${token}`,
//     },
//     body: JSON.stringify({ query }),
//   });

//   const data = await response.json();

//   if (data.errors) {
//     throw new Error(data.errors[0].message);
//   }

//   return data.data;
// }

// async function loadUser() {
//   const query = `
//     {
//       user {
//         id
//         login
//       }
//     }
//   `;

//   const userData = await graphqlQuery(query);
//   const user = userData.user[0];

//   document.getElementById("userLogin").textContent = user.login;
//   document.getElementById("userId").textContent = user.id;
// }
// async function loadXP() {
//   const query = `
//     {
//       transaction(where: { type: { _eq: "xp" } }) {
//         amount
//         path
//         createdAt
//       }
//     }
//   `;

//   const data = await graphqlQuery(query);
//   const transactions = data.transaction;

//   const totalXP = transactions.reduce((sum, tx) => {
//     return sum + tx.amount;
//   }, 0);

//   document.getElementById("totalXp").textContent = totalXP;
//   drawXPGraph(transactions);
//   drawXPByProjectGraph(transactions);
// }

// async function loadPassFail() {
//   const query = `
//     {
//       result {
//         id
//         grade
//         path
//         createdAt
//         updatedAt
//         object {
//           id
//           name
//           type
//         }
//       }
//     }
//   `;

//   const data = await graphqlQuery(query);
//   const results = data.result;

//   const projectResults = results.filter((item) => {
//     return item.object && item.object.type === "project";
//   });

//   const latestByPath = {};

//   projectResults.forEach((item) => {
//     const key = item.path;

//     if (!latestByPath[key]) {
//       latestByPath[key] = item;
//       return;
//     }

//     const currentDate = new Date(item.updatedAt || item.createdAt);
//     const savedDate = new Date(latestByPath[key].updatedAt || latestByPath[key].createdAt);

//     if (currentDate > savedDate) {
//       latestByPath[key] = item;
//     }
//   });

//   const finalProjects = Object.values(latestByPath);

//  const passed = finalProjects.filter((item) => item.grade >= 1).length;
// const failed = finalProjects.filter((item) => item.grade === 0).length;

// const total = passed + failed;
// const passRate = total === 0 ? 0 : Math.round((passed / total) * 100);

// document.getElementById("passedCount").textContent = passed;
// document.getElementById("failedCount").textContent = failed;
// document.getElementById("passRate").textContent = passRate;

// drawPassFailGraph(passed, failed);
// }

// async function loadSkills() {
//   const query = `
//     {
//       transaction(where: { type: { _like: "skill_%" } }) {
//         type
//         amount
//       }
//     }
//   `;

//   const data = await graphqlQuery(query);
//   const skills = data.transaction;

//   const skillMap = {};

//   skills.forEach((skill) => {
//     const skillName = skill.type.replace("skill_", "");

//     if (!skillMap[skillName]) {
//       skillMap[skillName] = 0;
//     }

//     if (skill.amount > skillMap[skillName]) {
//       skillMap[skillName] = skill.amount;
//     }
//   });

//   const skillData = Object.entries(skillMap)
//     .sort((a, b) => b[1] - a[1])
//     .slice(0, 6)
//     .map(([name, value]) => {
//       return {
//         name,
//         value,
//       };
//     });

//   drawSkillsRadar(skillData);
// }

const GRAPHQL_URL = "https://learn.reboot01.com/api/graphql-engine/v1/graphql";

async function graphqlQuery(query) {
  const token = localStorage.getItem("jwt");

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query }),
  });

  const data = await response.json();

  if (data.errors) {
    throw new Error(data.errors[0].message);
  }

  return data.data;
}

async function loadUser() {
  const query = `
    {
      user {
        id
        login
      }
    }
  `;

  const userData = await graphqlQuery(query);
  const user = userData.user[0];

  document.getElementById("userLogin").textContent = user.login;
  document.getElementById("userId").textContent = user.id;
}
async function loadXP() {
  const query = `
    {
      transaction(where: { type: { _eq: "xp" } }) {
        amount
        path
        createdAt
      }
    }
  `;

  const data = await graphqlQuery(query);
  const transactions = data.transaction;

  const totalXP = transactions.reduce((sum, tx) => {
    return sum + tx.amount;
  }, 0);

  document.getElementById("totalXp").textContent = totalXP;
  drawXPGraph(transactions);
  drawXPByProjectGraph(transactions);
}

async function loadPassFail() {
  const query = `
    {
      result {
        id
        grade
        path
        createdAt
        updatedAt
        object {
          id
          name
          type
        }
      }
    }
  `;

  const data = await graphqlQuery(query);
  const results = data.result;

  const projectResults = results.filter((item) => {
    return item.object && item.object.type === "project";
  });

  const latestByPath = {};

  projectResults.forEach((item) => {
    const key = item.path;

    if (!latestByPath[key]) {
      latestByPath[key] = item;
      return;
    }

    const currentDate = new Date(item.updatedAt || item.createdAt);
    const savedDate = new Date(latestByPath[key].updatedAt || latestByPath[key].createdAt);

    if (currentDate > savedDate) {
      latestByPath[key] = item;
    }
  });

  const finalProjects = Object.values(latestByPath);

 const passed = finalProjects.filter((item) => item.grade >= 1).length;
const failed = finalProjects.filter((item) => item.grade === 0).length;

const total = passed + failed;
const passRate = total === 0 ? 0 : Math.round((passed / total) * 100);

document.getElementById("passedCount").textContent = passed;
document.getElementById("failedCount").textContent = failed;
document.getElementById("passRate").textContent = passRate;

drawPassFailGraph(passed, failed);
}

async function loadSkills() {
  const query = `
    {
      transaction(where: { type: { _like: "skill_%" } }) {
        type
        amount
      }
    }
  `;

  const data = await graphqlQuery(query);
  const skills = data.transaction;

  const skillMap = {};

  skills.forEach((skill) => {
    const skillName = skill.type.replace("skill_", "");

    if (!skillMap[skillName]) {
      skillMap[skillName] = 0;
    }

    if (skill.amount > skillMap[skillName]) {
      skillMap[skillName] = skill.amount;
    }
  });

  const skillData = Object.entries(skillMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, value]) => {
      return {
        name,
        value,
      };
    });

  drawSkillsRadar(skillData);
}