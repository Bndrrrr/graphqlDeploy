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
      transaction(
        where: {
          type: { _eq: "xp" }
          _or: [
            { object: { type: { _eq: "project" } } }
            { path: { _eq: "/bahrain/bh-module/piscine-js" } }
          ]
        }
        order_by: { createdAt: asc }
      ) {
        amount
        path
        createdAt
        object {
          name
          type
        }
      }
    }
  `;

  const data = await graphqlQuery(query);
  const transactions = data.transaction;

  const totalXP = transactions.reduce((sum, tx) => {
    return sum + tx.amount;
  }, 0);

  document.getElementById("totalXp").textContent = formatXP(totalXP);

  drawXPGraph(transactions);
  drawXPByProjectGraph(transactions);

  console.log("Total XP transactions:", transactions);
  console.log("Total XP:", totalXP, formatXP(totalXP));
}

function formatXP(xp) {
  if (xp >= 1000000) {
    return (xp / 1000000).toFixed(2) + " MB";
  }

  if (xp >= 1000) {
    return (xp / 1000).toFixed(2) + " kB";
  }

  return xp + " B";
}
async function loadPassFail() {
  const query = `
    {
      total_projects: result_aggregate(
        where: {
          object: { type: { _eq: "project" } }
        }
      ) {
        aggregate {
          count(distinct: true, columns: objectId)
        }
      }

      passed_projects: result_aggregate(
        where: {
          grade: { _gte: 1 }
          object: { type: { _eq: "project" } }
        }
      ) {
        aggregate {
          count(distinct: true, columns: objectId)
        }
      }

      failed_projects: result_aggregate(
        where: {
          grade: { _gte: 0, _lt: 1 }
          object: { type: { _eq: "project" } }
        }
      ) {
        aggregate {
          count(distinct: true, columns: objectId)
        }
      }
    }
  `;

  try {
    const data = await graphqlQuery(query);

  
    const passed = data.passed_projects.aggregate.count;
    const failed = data.failed_projects.aggregate.count;
    const total=passed + failed;

  const passRate = total === 0 ? 0 : ((passed / total) * 100).toFixed(2);

    document.getElementById("passRate").textContent = passRate;

    drawPassFailGraph(passed, failed);

    console.log("total:", total);
    console.log("passed:", passed);
    console.log("failed:", failed);
    console.log("passRate:", passRate);
  } catch (error) {
    console.error("loadPassFail error:", error);
  }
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

