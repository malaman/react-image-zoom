import React from 'react';
import PropTypes from 'prop-types';
import ImageZoom from 'js-image-zoom';

class ReactImageZoom extends React.Component {
  constructor(props) {
    super(props);
    this.container = undefined;
    this.observer = null;
    this.getRef = this.getRef.bind(this);
  }

  componentDidMount() {
    this.setupLazyLoading();
  }

  UNSAFE_componentWillUnmount() {
    this.kill();
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  UNSAFE_componentWillReceiveProps(nextProps) {
    if (this.props !== nextProps) {
      this.kill();
      this.rerenderImageZoom(nextProps);
    }
  }

  setupLazyLoading() {
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.rerenderImageZoom(this.props);
              this.observer.disconnect(); 
            }
          });
        },
        { rootMargin: '100px' } 
      );

      if (this.container) {
        this.observer.observe(this.container);
      }
    } else {
      this.rerenderImageZoom(this.props);
    }
  }

  rerenderImageZoom(props) {
    if (!this.imageZoom) {
      this.imageZoom = new ImageZoom(this.container, JSON.parse(JSON.stringify(props)));
    }
  }

  setup() {
    this.imageZoom.setup();
  }

  kill() {
    if (this.imageZoom) {
      this.imageZoom.kill();
      this.imageZoom = void 0;
    }
  }

  getRef(ref) {
    this.container = ref;
  }

  render() {
    return <div ref={this.getRef} style={{ minHeight: '300px' }} />;
  }
}

ReactImageZoom.propTypes = {
  width: PropTypes.number,
  img: PropTypes.string,
  height: PropTypes.number,
  zoomWidth: PropTypes.number,
  scale: PropTypes.number,
  offset: PropTypes.object,
  zoomStyle: PropTypes.string,
  zoomLensStyle: PropTypes.string,
  zoomPosition: PropTypes.oneOf(['top', 'left', 'bottom', 'right', 'original']),
};

export default ReactImageZoom;
