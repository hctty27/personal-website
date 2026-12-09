import { projects } from './projects';
type Stats={stars:number;forks:number;language:string|null;updated:string};
export async function getProjects(){
  return Promise.all(projects.map(async project=>{
    try {
      const slug=new URL(project.url).pathname.slice(1);
      const response=await fetch('https://api.github.com/repos/'+slug,{
        headers:{Accept:'application/vnd.github+json','User-Agent':'CHENG-personal-website'},signal:AbortSignal.timeout(3500)
      });
      if(!response.ok)throw new Error('GitHub unavailable');
      const data=await response.json();
      if(data.private!==false||data.full_name?.toLowerCase()!==slug.toLowerCase()||!Number.isFinite(data.stargazers_count)||!Number.isFinite(data.forks_count))throw new Error('Unexpected GitHub data');
      const stats:Stats={stars:data.stargazers_count,forks:data.forks_count,language:typeof data.language==='string'?data.language:null,updated:data.pushed_at};
      return {...project,stats};
    }catch{return {...project,stats:null}}
  }));
}
