import React, { Children, HTMLAttributes, forwardRef } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
/** @internal */
import './CIcon.css'

export interface CIconSvgProps extends Omit<HTMLAttributes<SVGSVGElement>, 'content'> {
  /**
   * A string of all className you want applied to the component.
   */
  className?: string
  /**
   * Use for replacing default CIcon component classes. Prop is overriding the 'size' prop.
   */
  customClassName?: string | string[]
  /**
   * The height attribute defines the vertical length of an icon.
   */
  height?: number
  /**
   * Size of the icon. Available sizes: 'sm', 'lg', 'xl', 'xxl', '3xl...9xl', 'custom', 'custom-size'.
   */
  size?:
    | 'custom'
    | 'custom-size'
    | 'sm'
    | 'lg'
    | 'xl'
    | 'xxl'
    | '3xl'
    | '4xl'
    | '5xl'
    | '6xl'
    | '7xl'
    | '8xl'
    | '9xl'
  /**
   * Title tag content, also set as the svg's `aria-label` unless the svg has its own. An svg named by no `title`, `aria-label` or `aria-labelledby`, on the component or on the svg, gets `aria-hidden="true"`; an `aria-hidden` you pass on either wins.
   */
  title?: string
  /**
   * The width attribute defines the horizontal length of an icon.
   */
  width?: number
}

export const CIconSvg = forwardRef<SVGSVGElement, CIconSvgProps>(
  ({ children, className, customClassName, height, size, title, width, ...rest }, ref) => {
    const _className = customClassName
      ? classNames(customClassName)
      : classNames(
          'icon',
          {
            [`icon-${size}`]: size,
            [`icon-custom-size`]: height || width,
          },
          className,
        )

    return (
      <>
        {Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            const childProps = child.props as { [key: string]: any }
            const named =
              title ||
              rest['aria-label'] ||
              rest['aria-labelledby'] ||
              childProps['aria-label'] ||
              childProps['aria-labelledby']

            return React.cloneElement(
              child as React.ReactElement<any>,
              {
                ...(!named && childProps['aria-hidden'] === undefined && { 'aria-hidden': true }),
                ...(title && !childProps['aria-label'] && { 'aria-label': title }),
                className: _className,
                focusable: 'false',
                ref: ref,
                role: 'img',
                ...rest,
              },
              ...(title && childProps.children
                ? [<title>{title}</title>, childProps.children]
                : []),
            )
          }

          return
        })}
      </>
    )
  },
)

CIconSvg.propTypes = {
  className: PropTypes.string,
  customClassName: PropTypes.string,
  height: PropTypes.number,
  size: PropTypes.oneOf([
    'custom',
    'custom-size',
    'sm',
    'lg',
    'xl',
    'xxl',
    '3xl',
    '4xl',
    '5xl',
    '6xl',
    '7xl',
    '8xl',
    '9xl',
  ]),
  title: PropTypes.string,
  width: PropTypes.number,
}

CIconSvg.displayName = 'CIconSvg'
