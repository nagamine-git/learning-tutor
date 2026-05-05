<script lang="ts">
  import type { Question } from "../data/types";
  import ChoiceCard from "./ChoiceCard.svelte";
  import CodeChallenge from "./CodeChallenge.svelte";
  import VimChallenge from "./VimChallenge.svelte";

  interface Props {
    question: Question;
    questionNumber: number;
    totalInBlock: number;
    streak: number;
    onAnswered: (correct: boolean, chosenIdx?: 0 | 1 | 2) => void;
  }
  let {
    question,
    questionNumber,
    totalInBlock,
    streak,
    onAnswered,
  }: Props = $props();
</script>

{#if question.type === "choice"}
  <ChoiceCard
    {question}
    {questionNumber}
    {totalInBlock}
    {streak}
    {onAnswered}
  />
{:else if question.type === "code"}
  <CodeChallenge
    {question}
    {questionNumber}
    {totalInBlock}
    {streak}
    onAnswered={(correct) => onAnswered(correct)}
  />
{:else if question.type === "vim"}
  <VimChallenge
    {question}
    {questionNumber}
    {totalInBlock}
    {streak}
    onAnswered={(correct) => onAnswered(correct)}
  />
{/if}
