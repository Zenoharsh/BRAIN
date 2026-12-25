import FlyingBirds from '@/components/mithila/FlyingBirds';

const ART = '/mithila/golghar';

const Palm = ({ className, delay }: { className: string; delay: string }) => (
  <img src={`${ART}/palm.svg`} alt="" className={`breeze absolute max-w-none !origin-bottom ${className}`} style={{ animationDelay: delay }} />
);

/** Golghar and its palms from the April drawing, standing on the bottom edge of the parent. */
export default function GolgharScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <img src={`${ART}/sun.svg`} alt="" className="turn-slow absolute top-[270px] right-[7%] w-24 md:top-[330px] md:w-36 lg:top-28 lg:right-[3%]" />
      <FlyingBirds />
      <div className="absolute bottom-10 left-1/2 w-[400px] -translate-x-1/2 md:w-[560px] lg:left-auto lg:right-[4%] lg:w-[600px] lg:translate-x-0">
        <img src={`${ART}/golghar.svg`} alt="" className="block w-full" />
        <Palm className="bottom-0 -left-[14%] w-[27%]" delay="0s" />
        <Palm className="bottom-0 left-[4%] w-[18%]" delay="-2s" />
        <Palm className="-right-[10%] bottom-0 w-[25%]" delay="-3.5s" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-16 border-t-[3px] border-ink bg-[#1f7a4c] bg-[url(/mithila/banyan/flowers.svg)] bg-[length:126px_28px] bg-[position:0_40%] bg-repeat-x" />
    </div>
  );
}
