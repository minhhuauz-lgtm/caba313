
const fs = require('fs');
const { Octokit } = require('@octokit/rest');

async function main(){
  const token = process.env.GITHUB_TOKEN;
  const repoFull = process.env.GITHUB_REPOSITORY; // e.g., owner/repo
  if(!token || !repoFull){
    console.error('Missing GITHUB_TOKEN or GITHUB_REPOSITORY');
    process.exit(1);
  }
  const [owner, repo] = repoFull.split('/');
  const octo = new Octokit({ auth: token });

  let page = 1, per_page = 100, items = [];
  while(true){
    const { data } = await octo.issues.listForRepo({
      owner, repo, state:'open', labels:'waitlist', per_page, page
    });
    if(!data.length) break;
    items = items.concat(data);
    if(data.length < per_page) break;
    page++;
  }

  function pick(line, key){
    const re = new RegExp(`^\\s*${key}\\s*:?\\s*(.*)$`, 'i');
    const m = line.match(re); return m ? m[1].trim() : null;
  }

  const rows = items.map(it=>{
    // Parse body lines like "IGN: xxx"
    const body = it.body || '';
    const lines = body.split(/\r?\n/).map(s=>s.replace(/^>\s*/, '')); // strip block-quote if any
    let data = {};
    for(const ln of lines){
      for(const key of ['IGN','Discord','Mode','Region','Notes']){
        const v = pick(ln, key);
        if(v){ data[key.toLowerCase()] = v; }
      }
    }
    return {
      number: it.number,
      id: it.id,
      url: it.html_url,
      createdAt: it.created_at,
      ...data
    };
  });

  fs.mkdirSync('data', { recursive: true });
  fs.writeFileSync('data/waitlist.json', JSON.stringify(rows, null, 2));
  console.log(`Built data/waitlist.json with ${rows.length} rows`);
}
main().catch(e=>{ console.error(e); process.exit(1); });
