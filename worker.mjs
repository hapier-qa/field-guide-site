export default {
    fetch() {
        console.log('qa1203-workers-git-builds: request v1');
        return new Response('qa1203-workers-git-builds v1\n', {
            headers: { 'cache-control': 'no-store', 'content-type': 'text/plain; charset=utf-8' },
        });
    },
};
