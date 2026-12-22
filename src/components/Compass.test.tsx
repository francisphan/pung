import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { newGame } from '../engine/game'
import Compass from './Compass'

describe('the marker in the middle of the table', () => {
  it.each([
    [0, 'East round', 'Hand 1 of 4'],
    [4, 'South round', 'Hand 1 of 4'],
    [15, 'North round', 'Hand 4 of 4'],
  ])('counts the hands of the round being played (dealer change %i)', (dealerIndex, round, hand) => {
    render(<Compass state={{ ...newGame({ minimumFaan: 3, rounds: 4 }, 1), dealerIndex }} />)
    expect(screen.getByText(round)).toBeInTheDocument()
    expect(screen.getByText(hand)).toBeInTheDocument()
  })
})
