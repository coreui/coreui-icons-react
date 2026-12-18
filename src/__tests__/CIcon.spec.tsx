import React from 'react'
import { render } from '@testing-library/react'
import '@testing-library/jest-dom'
import CIcon, { CIconSvg } from './../'

const PATH = ['64 64', '<path d="M0 0h64v64H0z"></path>']

describe('CIcon', () => {
  it('renders svg with class="icon"', () => {
    const { container } = render(<CIcon />)
    expect(container.firstChild).toHaveClass('icon')
  })

  it('renders no text in the svg for an icon missing from icons', () => {
    const { container } = render(<CIcon icon="cil-missing" />)
    expect(container.querySelector('svg')?.innerHTML).toBe('')
  })

  it('renders no text in the svg without an icon', () => {
    const { container } = render(<CIcon />)
    expect(container.querySelector('svg')?.innerHTML).toBe('')
  })

  it('renders svg with size', () => {
    const { container } = render(<CIcon size="xl" />)
    expect(container.firstChild).toHaveClass('icon-xl')
  })

  it('renders svg with custom size', () => {
    const { container } = render(<CIcon height={20} />)
    expect(container.firstChild).toHaveClass('icon-custom-size')
  })

  it('renders svg with className', () => {
    const { container } = render(<CIcon className="icon-test" />)
    expect(container.firstChild).toHaveClass('icon-test')
  })

  it('renders markup in the title as text', () => {
    const { container } = render(<CIcon icon={PATH} title={'<b>A</b> &amp; B'} />)
    expect(container.querySelector('svg title')?.textContent).toBe('<b>A</b> &amp; B')
    expect(container.querySelector('svg b')).toBeNull()
  })

  it('hides the svg from assistive technologies without a title', () => {
    const { container } = render(<CIcon icon={PATH} />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('hides the svg with use from assistive technologies without a title', () => {
    const { container } = render(<CIcon use="#cil-flag" />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('exposes the svg named by its title', () => {
    const { container } = render(<CIcon icon={PATH} title="Flag" />)
    const svg = container.querySelector('svg')
    expect(svg).not.toHaveAttribute('aria-hidden')
    expect(svg).toHaveAttribute('role', 'img')
    expect(svg).toHaveAttribute('aria-label', 'Flag')
    expect(container.querySelector('svg title')?.textContent).toBe('Flag')
    expect(container.querySelector('.visually-hidden')).toBeNull()
  })

  it('exposes the svg with use named by its title', () => {
    const { container } = render(<CIcon title="Flag" use="#cil-flag" />)
    const svg = container.querySelector('svg')
    expect(svg).not.toHaveAttribute('aria-hidden')
    expect(svg).toHaveAttribute('aria-label', 'Flag')
    expect(container.querySelector('svg title')?.textContent).toBe('Flag')
    expect(container.querySelector('svg title + use')).toHaveAttribute('href', '#cil-flag')
  })

  it('updates aria-hidden and the title when the title changes', () => {
    const { container, rerender } = render(<CIcon icon={PATH} />)
    rerender(<CIcon icon={PATH} title="Flag" />)
    expect(container.querySelector('svg')).not.toHaveAttribute('aria-hidden')
    expect(container.querySelector('svg title')?.textContent).toBe('Flag')
    rerender(<CIcon icon={PATH} />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('svg')).not.toHaveAttribute('aria-label')
    expect(container.querySelector('svg title')).toBeNull()
  })

  it.each(['aria-label', 'aria-labelledby'])('exposes the svg named by %s', (attribute) => {
    const { container } = render(<CIcon icon={PATH} {...{ [attribute]: 'Flag' }} />)
    expect(container.querySelector('svg')).not.toHaveAttribute('aria-hidden')
    expect(container.querySelector('svg')).toHaveAttribute(attribute, 'Flag')
  })

  it.each(['aria-label', 'aria-labelledby'])(
    'exposes the svg with use named by %s',
    (attribute) => {
      const { container } = render(<CIcon use="#cil-flag" {...{ [attribute]: 'Flag' }} />)
      expect(container.querySelector('svg')).not.toHaveAttribute('aria-hidden')
      expect(container.querySelector('svg')).toHaveAttribute(attribute, 'Flag')
    },
  )

  it('lets aria-label override the title', () => {
    const { container } = render(<CIcon icon={PATH} title="Flag" aria-label="Banner" />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', 'Banner')
  })

  it('lets aria-label override the title with use', () => {
    const { container } = render(<CIcon title="Flag" use="#cil-flag" aria-label="Banner" />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', 'Banner')
  })

  it.each([{ icon: PATH }, { use: '#cil-flag' }])(
    'sets no aria-label for an empty title',
    (props) => {
      const { container } = render(<CIcon {...props} title="" />)
      expect(container.querySelector('svg')).not.toHaveAttribute('aria-label')
      expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    },
  )

  it('lets aria-hidden be overridden', () => {
    const { container } = render(<CIcon icon={PATH} aria-hidden={false} />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'false')
  })

  it('renders svg with custom className', () => {
    const { container } = render(<CIcon customClassName="icon-custom-test" />)
    expect(container.firstChild).toHaveClass('icon-custom-test')
  })
})

describe('CIconSvg', () => {
  it('hides the svg from assistive technologies without a title', () => {
    const { container } = render(
      <CIconSvg>
        <svg viewBox="0 0 64 64" />
      </CIconSvg>,
    )
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('exposes the svg named by its title', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => {})
    const { container } = render(
      <CIconSvg title="Logo">
        <svg viewBox="0 0 64 64">
          <path d="M0 0h64v64H0z" />
          <circle r="8" />
        </svg>
      </CIconSvg>,
    )
    const svg = container.querySelector('svg')
    expect(svg).not.toHaveAttribute('aria-hidden')
    expect(svg).toHaveAttribute('role', 'img')
    expect(svg).toHaveAttribute('aria-label', 'Logo')
    expect(svg?.firstElementChild?.tagName).toBe('title')
    expect(svg?.firstElementChild?.textContent).toBe('Logo')
    expect(svg?.querySelectorAll('path, circle')).toHaveLength(2)
    expect(container.querySelector('.visually-hidden')).toBeNull()
    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  })

  it('keeps the children of the svg without a title', () => {
    const { container } = render(
      <CIconSvg>
        <svg viewBox="0 0 64 64">
          <path d="M0 0h64v64H0z" />
        </svg>
      </CIconSvg>,
    )
    expect(container.querySelector('svg')?.innerHTML).toBe('<path d="M0 0h64v64H0z"></path>')
  })

  it.each(['aria-label', 'aria-labelledby'])('exposes the svg named by %s', (attribute) => {
    const { container } = render(
      <CIconSvg {...{ [attribute]: 'Logo' }}>
        <svg viewBox="0 0 64 64" />
      </CIconSvg>,
    )
    expect(container.querySelector('svg')).not.toHaveAttribute('aria-hidden')
    expect(container.querySelector('svg')).toHaveAttribute(attribute, 'Logo')
  })

  it.each(['aria-label', 'aria-labelledby'])('keeps %s of the svg itself', (attribute) => {
    const { container } = render(
      <CIconSvg>
        <svg viewBox="0 0 64 64" {...{ [attribute]: 'Logo' }} />
      </CIconSvg>,
    )
    expect(container.querySelector('svg')).not.toHaveAttribute('aria-hidden')
    expect(container.querySelector('svg')).toHaveAttribute(attribute, 'Logo')
  })

  it('lets aria-label override the title', () => {
    const { container } = render(
      <CIconSvg title="Logo" aria-label="Brand">
        <svg viewBox="0 0 64 64">
          <path d="M0 0h64v64H0z" />
        </svg>
      </CIconSvg>,
    )
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', 'Brand')
    expect(container.querySelector('svg title')?.textContent).toBe('Logo')
  })

  it('keeps aria-hidden of the svg itself', () => {
    const { container } = render(
      <CIconSvg>
        <svg viewBox="0 0 64 64" aria-hidden="false" />
      </CIconSvg>,
    )
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'false')
  })

  it('keeps aria-label of the svg itself over the title', () => {
    const { container } = render(
      <CIconSvg title="Logo">
        <svg viewBox="0 0 64 64" aria-label="Brand">
          <path d="M0 0h64v64H0z" />
        </svg>
      </CIconSvg>,
    )
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', 'Brand')
    expect(container.querySelector('svg title')?.textContent).toBe('Logo')
  })

  it('names an element without children without adding a title', () => {
    const { container } = render(
      <CIconSvg title="Logo">
        <img alt="" src="logo.svg" />
      </CIconSvg>,
    )
    expect(container.querySelector('img')).toHaveAttribute('aria-label', 'Logo')
    expect(container.querySelector('title')).toBeNull()
  })

  it('names an svg filled with dangerouslySetInnerHTML without adding a title', () => {
    const { container } = render(
      <CIconSvg title="Logo">
        <svg dangerouslySetInnerHTML={{ __html: '<path d="M0 0h64v64H0z"></path>' }} />
      </CIconSvg>,
    )
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', 'Logo')
    expect(container.querySelector('svg')?.innerHTML).toBe('<path d="M0 0h64v64H0z"></path>')
  })

  it('lets aria-hidden be overridden', () => {
    const { container } = render(
      <CIconSvg aria-hidden={false}>
        <svg viewBox="0 0 64 64" />
      </CIconSvg>,
    )
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'false')
  })
})
