<script lang="ts">
    type score = { name: string; score: number };
    let scores: score[] = [];

    scores.push({ name: "Noor", score: 126 });
    scores.push({ name: "Daan", score: 118 });
    scores.push({ name: "Sam", score: 112 });
    scores.push({ name: "Yara", score: 105 });
    scores.push({ name: "Jesse", score: 98 });
    scores.push({ name: "Lina", score: 93 });
    scores.push({ name: "Milan", score: 87 });
    scores.push({ name: "Matty", score: 80 });
    scores.push({ name: "Isa", score: 76 });
    scores.push({ name: "Amir", score: 71 });
    scores.push({ name: "Fleur", score: 65 });
    scores.push({ name: "Lucas", score: 58 });
    scores.push({ name: "Bo", score: 49 });

    type gameType = 'oneMinute' | 'entireText';
    type error = ''

    let selectedMode = $state<gameType>('oneMinute');
    let error = $state<error>
    function switchGame (modus: gameType){
        if (modus === 'oneMinute' || modus === 'entireText'){
            selectedMode = modus;
        }
        else {error = 'invalid, try again.'}
    return error;
    }
</script>

<div id="promotion-text">
    <section id="left-side">
        <h2 class="greeting-text" style="margin-bottom: 1rem">
            Welcome to Keylab!
        </h2>

        <p class="greeting-text">The less you look,</p>
        <p class="greeting-text">the faster you get.</p>

        <p style='margin-top: 3rem;'> Want to see your speed?</p>
        <p>Do the test and find out.</p>

        <div id='test-toggle'>
            <button class=switch-button onclick={() => switchGame}>
                One minute
            </button>
            <button class=switch-button>
                Entire text
            </button>
        </div>

    </section>

    <section id="right-side">
        <h2 style="font-size:2rem;">Top 10 this week</h2>
        <div id='scores'>
            {#each scores.slice(0,10) as item, index}
            <p>{index + 1}. {item.name} {item.score} wpm</p>
            {/each}
        </div>
    </section>
</div>

<style>
    #promotion-text {
        display: flex;
        column-count: 2;
        padding: 1rem;
        margin-top: 1rem;
    }

    #left-side {
        text-align: left;
        flex: 1;
    }

    #right-side {
        text-align: center;
        flex: 1;
        font-size: 1rem;
    }

    #scores{
        width: fit-content; margin-inline: auto; text-align: left;
    }
    
    .greeting-text {
        margin: 0;
        font-size: 2rem;
    }

    #test-toggle{
        margin: 2.5rem; padding: 0.5rem; width: fit-content;
        background-color:rgba(252, 238, 168, 0.4); border-radius: 0.7rem;
    }

    .switch-button{
        padding: 1rem; border-radius: 0.7rem;
        background-color:rgba(242, 211, 92, 0.7);
        color: rgb(3, 119, 3); font-weight: bold;
    }
</style>
