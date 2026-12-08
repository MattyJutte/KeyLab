<script lang="ts">
    import {SquareTextAlignMiddleCenter} from "@lucide/svelte"
    let name = "matty";
</script>

<header id="header">
    <a href="/" id="header-div-left"> 
        <SquareTextAlignMiddleCenter class="page-title-icon"/>
        <h1>Keylab</h1>
    </a>

    <div id="header-div-right">
        <a class='nav-links' href="/typetest">
            Typetest
        </a>

        <a class='nav-links' href="scoreboard">
            Scoreboard
        </a>

        <a class='nav-links' href="help">
            Help
        </a>

        <a class='nav-links' href="profile">
            Profile
        </a>
    </div>
    
</header>

<style>
    #header{
        padding: 0.5rem 0.5rem; margin-top: 0; 
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;
        border-bottom: 2px solid rgb(211, 211, 211); 
    }
    #header-div-left{display: flex; align-items: center; background: none;}
    #header-div-right{display: flex; font-size: 1.2rem; gap: 0.5rem 1rem;}
</style>