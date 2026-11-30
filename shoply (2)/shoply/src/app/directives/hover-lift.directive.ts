import { Directive, HostBinding, HostListener } from '@angular/core';

/**
 * Diretiva personalizada 1.
 * Ao passar o mouse (ou tocar), o elemento sobe um pouco e ganha borda de destaque.
 */
@Directive({
  selector: '[appHoverLift]',
})
export class HoverLiftDirective {
  private lifted = false;

  @HostBinding('style.transform') get transform(): string {
    return this.lifted ? 'translateY(-4px)' : 'none';
  }

  @HostBinding('style.borderColor') get borderColor(): string | null {
    return this.lifted ? 'var(--shoply-accent)' : null;
  }

  @HostBinding('style.transition') readonly transition = 'transform .15s ease, border-color .15s ease';
  @HostBinding('style.cursor') readonly cursor = 'pointer';

  @HostListener('mouseenter')
  @HostListener('touchstart')
  onEnter(): void {
    this.lifted = true;
  }

  @HostListener('mouseleave')
  @HostListener('touchend')
  onLeave(): void {
    this.lifted = false;
  }
}
