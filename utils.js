export const LCS=(s1,s2,n,m)=>{ 
    //console.log(n,m);
    if(n==0||m==0){ 
        return 0;
    }
    
    if(s1.charAt(n-1)==s2.charAt(m-1)){ 
        let l = LCS(s1,s2,n-1,m-1);
        return l+1;
    }

    let r = Math.max(LCS(s1,s2,n-1,m),LCS(s1,s2,n,m-1));
    return r;
    
}
let dp= Array(501).fill().map(()=> Array(501).fill(-1));
export const EditDistance=(s1,s2,n,m)=>{ 
    if(n==0){ 
        return m;
    }
    if(m==0){ 
        return n;
    }
    if(dp[n-1][m-1]!=-1){ 
        return dp[n-1][m-1];
    }
    if(s1.charAt(n-1)==s2.charAt(m-1)){ 
        let l = EditDistance(s1,s2,n-1,m-1);
        dp[n-1][m-1]=l;
        return l;
    }
    let r1= Math.min(EditDistance(s1,s2,n-1,m),EditDistance(s1,s2,n,m-1));
    let r2 = Math.min(r1,EditDistance(s1,s2,n-1,m-1));
    dp[n-1][m-1]=r2+1;
    return r2+1;
}
